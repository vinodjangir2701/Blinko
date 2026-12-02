"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { axiosClient, notify } from "@/utils/helper";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Verified() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const [Loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [userEmail, setUserEmail] = useState("");


  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;

    setOtp(updatedOtp);

    // Move to next input
    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    const updatedOtp = ["", "", "", ""];

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const nextIndex = Math.min(pastedValue.length, 3);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerify = (e) => {
    e.preventDefault();

    const pinOtp = otp.join("");
    if (pinOtp.length !== 4) return;


    setLoading(true);

    axiosClient.post("api/auth/verifyUser", { email, otp: pinOtp })
      .then((res) => {
        notify(res.data.message, res.data.success);
        if (res.data.success) {
          setOtp(["", "", "", ""]);
          router.push("/login");
        }
      })
      .catch((err) => {
        const message = err.response?.data?.message || "Something went wrong";
        notify(message, false);
      })
      .finally(() => {
        setLoading(false);
      });

  };


  const fetchOtpExpireTime = useCallback(async () => {
    try {
      if (!email) return;
      axiosClient.get("api/auth/readOtpTimer", { params: { email } })
        .then((res) => {
          const otpExpiryTime = res.data.data.otpExpiry;
          const remainingTime = new Date(otpExpiryTime) - Date.now();
          setTimeLeft(remainingTime);
          setUserEmail(res.data.data.email);

        })
        .catch((err) => {
          console.log(err.message);
        });

    } catch (error) {
      console.log(error.message)
    }
  }, [email])


  useEffect(() => {
    fetchOtpExpireTime();
  }, [fetchOtpExpireTime]);





  const resendOtpHandeler = () => {
    axiosClient.patch("api/auth/resendOtp", { email })
      .then((res) => {
        notify(res.data.message, res.data.success);
        fetchOtpExpireTime();
      })
      .catch((err) => {
        const message = err.response?.data?.message || "Something went wrong";
        notify(message, false);
      });
  }






  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1000);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [timeLeft > 0])


  const totalSeconds = Math.floor(timeLeft / 1000);
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");








  return (
    <section className="min-h-screen w-full overflow-hidden bg-[#F7F8FB] px-5">

      <div className="mx-auto grid min-h-[700px] max-w-[1250px] grid-cols-1 items-center gap-10 lg:grid-cols-2">

        {/* LEFT - Illustration */}
        <div className="relative flex min-h-[400px] items-center justify-center">

          <Image
            src="/graphic13-1.svg"
            alt="Verification illustration"
            width={100}
            height={100}
            unoptimized
            className="relative z-10 w-full max-w-[600px] object-contain"
          />

          <Image
            src="/graphic13-2.svg"
            alt=""
            width={100}
            height={100}
            unoptimized
            className="absolute right-0 top-0 z-0 w-[110px]"
          />

        </div>

        {/* RIGHT - Verification Card */}
        <div className="mx-auto w-full max-w-[465px] rounded-xl border border-[#E5E7EF] bg-white px-7 py-10 text-[#202435] shadow-[0_8px_40px_rgba(35,58,149,0.10)] sm:px-10 sm:py-12">

          {/* Verification Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#EAF8FF]">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#233A95"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 7h6M9 11h6M9 15h.01M12 15h.01M15 15h.01" />
              </svg>

            </div>
          </div>

          {/* Heading */}
          <div className="mb-8 text-center">

            <h1 className="text-[26px] font-bold text-[#202435]">
              Email Verification
            </h1>

            <p className="mt-3 text-[15px] leading-5 text-[#777E90]">
              We have sent a 4-digit verification code to your email
              <Link href={"https://mail.google.com"} className="font-medium text-gray-950 px-1 underline ">
                {userEmail}
              </Link>
              address.
            </p>

          </div>

          {/* OTP Form */}
          <form onSubmit={handleVerify}>

            <div className="mb-8 flex justify-center gap-3 sm:gap-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handleChange(e.target.value, index)
                  }
                  onKeyDown={(e) =>
                    handleKeyDown(e, index)
                  }
                  onPaste={handlePaste}
                  className="h-[62px] w-[58px] rounded-lg border border-[#E5E7EF] bg-[#F7F8FB] text-center text-[25px] font-semibold text-[#233A95] outline-none transition focus:border-[#29BDF2] focus:bg-white focus:ring-2 focus:ring-[#29BDF2]/20"
                />
              ))}
            </div>

            <div className="text-center mb-3 text-sm font-light text-gray-500">
              {timeLeft > 0 ? (
                <p>
                  OTP expires in{" "}
                  <span className="font-semibold text-md text-red-400">
                    {mm}:{ss}
                  </span>
                </p>
              ) : (
                <p className="font-semibold text-md text-red-400">OTP expired</p>
              )}
            </div>



            {/* Verify Button */}
            <button
              type="submit"
              disabled={otp.some((digit) => digit === "")}
              className="h-[52px] w-full rounded-md bg-[#233A95] text-[17px] font-semibold text-white transition hover:bg-[#29BDF2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {
                Loading ? "verifying..." : "Verify OTP"
              }

            </button>

          </form>

          {/* Resend OTP */}
          <div className="mt-7 text-center">
            <p className="text-[15px] text-[#777E90]">
              Didn't receive the code?
            </p>
            <button
              type="button"
              disabled={timeLeft > 0}
              className={`mt-2 font-semibold text-[#758489] hover:underline ${timeLeft > 0 ? "disabled:cursor-not-allowed disabled:opacity-50" : "text-[#29BDF2] underline"}`}
              onClick={resendOtpHandeler}
            >
              Resend OTP
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}
