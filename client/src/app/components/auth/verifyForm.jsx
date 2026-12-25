
"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useSearchParams,
  useRouter,
} from "next/navigation";

import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { ShieldCheckIcon } from "@animateicons/react/lucide/shield-check-icon";
import { RefreshCw } from "lucide-react";

import { axiosClient, notify } from "@/utils/helper";

export default function Verified() {
  const router = useRouter();

  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const [Loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [userEmail, setUserEmail] = useState("");

  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  // Same background as Login page
  const backgroundImage =
    "https://images.unsplash.com/photo-1596367407372-96cb88503db6?auto=format&fit=crop&fm=jpg&q=85&w=2400";

  // OTP Input Handler
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;

    setOtp(updatedOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Keyboard Navigation
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Paste OTP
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

  // Verify OTP
  const handleVerify = (e) => {
    e.preventDefault();

    const pinOtp = otp.join("");

    if (pinOtp.length !== 4) return;

    setLoading(true);

    axiosClient
      .post("api/auth/verifyUser", {
        email,
        otp: pinOtp,
      })
      .then((res) => {
        notify(res.data.message, res.data.success);

        if (res.data.success) {
          setOtp(["", "", "", ""]);
          router.push("/login");
        }
      })
      .catch((err) => {
        const message =
          err.response?.data?.message ||
          "Something went wrong";

        notify(message, false);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Fetch OTP Expiry Time
  const fetchOtpExpireTime = useCallback(async () => {
    try {
      if (!email) return;

      axiosClient
        .get("api/auth/readOtpTimer", {
          params: { email },
        })
        .then((res) => {
          const otpExpiryTime = res.data.data.otpExpiry;

          const remainingTime =
            new Date(otpExpiryTime) - Date.now();

          setTimeLeft(remainingTime);
          setUserEmail(res.data.data.email);
        })
        .catch((err) => {
          console.log(err.message);
        });

    } catch (error) {
      console.log(error.message);
    }
  }, [email]);

  useEffect(() => {
    fetchOtpExpireTime();
  }, [fetchOtpExpireTime]);

  // Resend OTP
  const resendOtpHandeler = () => {
    axiosClient
      .patch("api/auth/resendOtp", { email })
      .then((res) => {
        notify(res.data.message, res.data.success);
        fetchOtpExpireTime();
      })
      .catch((err) => {
        const message =
          err.response?.data?.message ||
          "Something went wrong";

        notify(message, false);
      });
  };

  // Countdown Timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1000);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [timeLeft > 0]);

  const totalSeconds = Math.floor(timeLeft / 1000);

  const mm = String(
    Math.floor(totalSeconds / 60)
  ).padStart(2, "0");

  const ss = String(
    totalSeconds % 60
  ).padStart(2, "0");

  return (
    <section className="relative isolate h-dvh w-full overflow-hidden">

      {/* =====================================
          BACKGROUND IMAGE
      ===================================== */}

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url("${backgroundImage}")`,
        }}
      />



      {/* =====================================
          LOGO
      ===================================== */}

      <div className="absolute left-0 top-0 z-30 p-4 sm:p-6">

        <Image
          src="/logo.svg"
          alt="Blinko"
          width={150}
          height={80}
          priority
          unoptimized
          className="h-auto w-[115px] object-contain sm:w-[150px]"
        />

      </div>

      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <div className="mx-auto grid h-full min-h-0 w-full max-w-[1400px] grid-cols-1 items-center gap-4 px-5 pb-4 pt-20 md:grid-cols-2 md:gap-8 md:px-10 md:pb-6 md:pt-14">

        {/* LEFT ILLUSTRATION */}

        <div className="relative hidden h-full min-h-0 items-center justify-center md:flex">

          {/* Glow */}
          <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-[80px]" />

          {/* Main Illustration */}
          <Image
            src="/graphic13-1.svg"
            alt="Verification illustration"
            width={650}
            height={650}
            priority
            unoptimized
            className="relative z-10 max-h-[85%] w-full max-w-[600px] object-contain drop-shadow-[0_15px_20px_rgba(35,58,149,0.08)]"
          />

          {/* Secondary Illustration */}
          <Image
            src="/graphic13-2.svg"
            alt=""
            width={110}
            height={110}
            unoptimized
            className="absolute right-0 top-[12%] z-0 w-[110px]"
          />

        </div>

        {/* RIGHT VERIFICATION CARD */}

        <div className="flex h-full min-h-0 w-full items-center justify-center">

          <div className="max-h-full w-full max-w-[465px] overflow-y-auto rounded-2xl border border-white/80 bg-white px-6 py-6 text-[#202435] shadow-[0_20px_70px_rgba(35,58,149,0.18)] backdrop-blur-xl sm:px-10 sm:py-9">

             

            {/* HEADING */}

            <div className="mb-7 text-center">

              <h1 className="text-[25px] font-bold tracking-tight text-[#202435]">
                Email Verification
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#8991A3]">
                We have sent a 4-digit verification code to your email address.
              </p>

              {/* Email Address */}

              <div className="mt-3 flex items-center justify-center gap-2 break-all text-sm font-semibold text-[#233A95]">

                <MailIcon
                  size={18}
                  color="currentColor"
                  duration={1.2}
                />

                <Link
                  href="https://mail.google.com"
                  target="_blank"
                  className="underline underline-offset-2"
                >
                  {userEmail}
                </Link>

              </div>

            </div>

            {/* OTP FORM */}

            <form onSubmit={handleVerify}>

              {/* OTP INPUTS */}

              <div className="mb-6 flex justify-center gap-3 sm:gap-4">

                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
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
                    className="h-[55px] w-[50px] rounded-xl border border-[#b5b8c2] bg-white text-center text-[23px] font-semibold text-[#233A95] outline-none transition-all duration-300 hover:border-[#B8C9F5] focus:border-[#29BDF2] focus:ring-4 focus:ring-[#29BDF2]/10 sm:h-[62px] sm:w-[58px] sm:text-[25px]"
                  />
                ))}

              </div>

              {/* OTP TIMER */}

              <div className="mb-5 text-center text-sm text-[#8991A3]">

                {timeLeft > 0 ? (
                  <p>
                    OTP expires in{" "}
                    <span className="font-semibold text-[#E56B75]">
                      {mm}:{ss}
                    </span>
                  </p>
                ) : (
                  <p className="font-semibold text-[#E56B75]">
                    OTP expired
                  </p>
                )}

              </div>

              {/* VERIFY BUTTON */}

              <button
                type="submit"
                disabled={otp.some((digit) => digit === "")}
                className="h-[52px] w-full rounded-xl bg-[#233A95] text-[16px] font-semibold text-white shadow-[0_5px_15px_rgba(35,58,149,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#29BDF2] hover:shadow-lg hover:shadow-[#29BDF2]/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {Loading ? "Verifying..." : "Verify OTP"}
              </button>

            </form>

            {/* RESEND OTP */}

            <div className="mt-7 text-center">

              <p className="text-sm text-[#8991A3]">
                Didn't receive the code?
              </p>

              <button
                type="button"
                disabled={timeLeft > 0}
                className={`mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors ${
                  timeLeft > 0
                    ? "cursor-not-allowed text-[#AEB3C2] opacity-50"
                    : "text-[#29BDF2] hover:text-[#233A95] hover:underline"
                }`}
                onClick={resendOtpHandeler}
              >

                <RefreshCw size={16} />

                Resend OTP

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
