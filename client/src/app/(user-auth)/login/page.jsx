"use client";

import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { axiosClient } from "@/utils/helper";
import { notify } from "@/utils/helper";
import { useRouter } from "next/navigation";



export default function LoginSign() {

  const router = useRouter();

  const [activeTab, setActiveTab] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false)

  const passView = () => {
    setShowPass((prev) => !prev);
  };


  const submitHandler = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      email: formData.get("email").trim(),
      password: formData.get("password"),
    };

    if (activeTab === "register") {
      payload.name = formData.get("name").trim();
    }

    if (payload.password.length < 6) {
      return notify("Password must be at least 6 characters", false);
    }

    const url = activeTab === "login" ? "api/auth/login" : "api/auth/register";

    try {
      setLoading(true);
      const res = await axiosClient.post(url, payload);
      notify(res.data.message, res.data.success);

      if (res.data.success) {
        form.reset();

        if (activeTab === "register") {
          router.push(`/verify?email=${encodeURIComponent(payload.email)}`);
        } else {
          router.refresh();
          router.push("/");
          router.refresh();
        }
      }
    } catch (err) {
      notify(err.response?.data?.message || "Something went wrong", false);
    } finally {
      setLoading(false);
    }
  };


  const inputClass = "h-[54px] w-full rounded-md border border-[#E5E7EF] bg-white px-5 text-[16px] text-[#202435]outline-none transition focus:border-[#29BDF2]";

  return (
    <section className="min-h-screen w-full overflow-hidden bg-[#F7F8FB] px-5 py-0  ">
      <div className="mx-auto grid min-h-[700px] max-w-[1250px] grid-cols-1 items-center gap-10 lg:grid-cols-2">
        {/* LEFT - Illustration */}
        <div className="relative flex min-h-[400px] items-center justify-center">

          <img
            src="/graphic13-1.svg"
            alt="Login illustration"
            className="relative z-10 w-full max-w-[600px] object-contain"
          />

          <img
            src="/graphic13-2.svg"
            alt=""
            className="absolute right-0 top-0 z-0 w-[110px]"
          />

        </div>

        {/* RIGHT - Login Card */}
        <div className="mx-auto w-full max-w-[465px] rounded-xl border border-[#E5E7EF] bg-white px-7 py-4 text-[#202435] shadow-[0_8px_40px_rgba(35,58,149,0.10)] sm:px-10 sm:py-12">

          {/* Brand Logo */}
          <div className="mb-8 text-center">
            <Image
              src="/logo.svg"
              alt="VNINEPIK"
              width={100}
              height={100}
              unoptimized
              className="mx-auto h-auto w-[170px] object-contain"
            />

            <p className="mt-3 text-[15px] text-[#777E90]">
              Your one-stop shopping destination.
            </p>
          </div>

          {/* Login / Register Tabs */}
          <div className="mb-6 grid grid-cols-2 border-b border-[#E5E7EF]">

            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={`relative pb-4 text-[19px] font-semibold transition ${activeTab === "login"
                ? "text-[#233A95]"
                : "text-[#AEB3C2] hover:text-[#233A95]"
                }`}
            >
              LOGIN

              {activeTab === "login" && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#29BDF2]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`relative pb-4 text-[19px] font-semibold transition ${activeTab === "register"
                ? "text-[#233A95]"
                : "text-[#AEB3C2] hover:text-[#233A95]"
                }`}
            >
              REGISTER

              {activeTab === "register" && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#29BDF2]" />
              )}
            </button>

          </div>

          {/* Heading */}
          <div className="mb-4 text-center">
            <h1 className="text-[25px] font-bold text-[#202435]">
              {activeTab === "login"
                ? "Welcome Back!"
                : "Create Your Account"}
            </h1>
          </div>

          {/* Form */}
          <form onSubmit={submitHandler}>

            {activeTab === "register" && (
              <div className="mb-4">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className={inputClass}
                />
              </div>
            )}

            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="E-mail Address"
                className={inputClass}
              />
            </div>

            <div className="mb-5 relative">

              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Password"
                className={inputClass}
              />

              <div className="absolute right-0 top-[50%] translate-y-[-50%] pr-3.5 cursor-pointer">
                {showPass ? (
                  <EyeOff onClick={passView} size={22} color="#AEB3C2" />
                ) : (
                  <Eye onClick={passView} size={22} color="#AEB3C2" />
                )}
              </div>
            </div>

            {activeTab === "login" && (
              <div className="mb-6 flex items-center justify-between text-sm">

                <label className="flex cursor-pointer items-center gap-2 text-[#555D70]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[#233A95]"
                  />
                  Remember me
                </label>

                <a href="/forgot-password"
                  className="font-medium text-[#29BDF2] hover:underline"
                >
                  Forgot Password?
                </a>

              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="h-[52px] w-full rounded-md bg-[#233A95] text-[17px] font-semibold text-white transition hover:bg-[#29BDF2]"
            >
              {activeTab === "login" ? "Login" : loading ? "Registering..." : "Create Account"}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

