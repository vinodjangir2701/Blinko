
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { UserRoundIcon } from "@animateicons/react/lucide/user-round-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { LockKeyholeIcon } from "@animateicons/react/lucide/lock-keyhole-icon";
import { EyeIcon } from "@animateicons/react/lucide/eye-icon";
import { EyeOffIcon } from "@animateicons/react/lucide/eye-off-icon";

import { axiosClient, notify } from "@/utils/helper";

export default function LoginSign() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // Free Unsplash Background
  const backgroundImage =
    "https://images.unsplash.com/photo-1596367407372-96cb88503db6?auto=format&fit=crop&fm=jpg&q=85&w=2400";

  // Input Styles
  const inputClass =
    "h-[50px] w-full rounded-xl border border-[#E5E7EF] bg-white pl-12 pr-12 text-[15px] text-[#202435] outline-none transition-all duration-300 placeholder:text-[#A0A7B5] hover:border-[#B8C9F5] focus:border-[#29BDF2] focus:ring-4 focus:ring-[#29BDF2]/10 sm:h-[54px]";

  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#AEB3C2] transition-colors group-focus-within:text-[#29BDF2]";

  // Submit Handler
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

    const url =
      activeTab === "login"
        ? "api/auth/login"
        : "api/auth/register";

    try {
      setLoading(true);

      const res = await axiosClient.post(url, payload);

      notify(res.data.message, res.data.success);

      if (res.data.success) {
        form.reset();

        if (activeTab === "register") {
          router.push(
            `/verify?email=${encodeURIComponent(payload.email)}`
          );
        } else {
          router.push("/");
          router.refresh();
        }
      }
    } catch (err) {
      notify(
        err.response?.data?.message || "Something went wrong",
        false
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative isolate h-dvh w-full overflow-hidden bg-[#A5B8F5]">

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

          <Image
            src="/graphic13-1.svg"
            alt="Blinko Shopping Illustration"
            width={650}
            height={650}
            priority
            unoptimized
            className="relative z-10 max-h-[85%] w-full max-w-[600px] object-contain drop-shadow-[0_15px_20px_rgba(35,58,149,0.08)]"
          />

        </div>

        {/* RIGHT LOGIN CARD */}

        <div className="flex h-full min-h-0 w-full items-center justify-center">

          <div className="max-h-full w-full max-w-[465px] overflow-y-auto rounded-2xl border border-white/80 bg-white px-6 py-6 shadow-[0_20px_70px_rgba(35,58,149,0.18)] backdrop-blur-xl sm:px-10 sm:py-9">

            {/* LOGIN / REGISTER TABS */}

            <div className="mb-6 grid grid-cols-2 border-b border-[#E5E7EF]">

              {["login", "register"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab);
                    setShowPass(false);
                  }}
                  className={`relative pb-4 text-[17px] font-semibold uppercase transition-colors duration-300 ${
                    activeTab === tab
                      ? "text-[#233A95]"
                      : "text-[#AEB3C2] hover:text-[#233A95]"
                  }`}
                >
                  {tab}

                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#29BDF2]" />
                  )}
                </button>
              ))}

            </div>

            {/* HEADING */}

            <div className="mb-6 text-center">

              <h1 className="text-[25px] font-bold tracking-tight text-[#202435]">
                {activeTab === "login"
                  ? "Welcome Back!"
                  : "Create Your Account"}
              </h1>

              <p className="mt-2 text-sm text-[#8991A3]">
                {activeTab === "login"
                  ? "Please enter your details to sign in."
                  : "Join Blinko and start shopping today."}
              </p>

            </div>

            {/* FORM */}

            <form onSubmit={submitHandler} className="space-y-4">

              {/* NAME */}

              {activeTab === "register" && (
                <div className="group relative">

                  <UserRoundIcon
                    size={20}
                    color="currentColor"
                    duration={1.2}
                    className={iconClass}
                  />

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    autoComplete="name"
                    required
                    className={inputClass}
                  />

                </div>
              )}

              {/* EMAIL */}

              <div className="group relative">

                <MailIcon
                  size={20}
                  color="currentColor"
                  duration={1.2}
                  className={iconClass}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="E-mail Address"
                  autoComplete="email"
                  required
                  className={inputClass}
                />

              </div>

              {/* PASSWORD */}

              <div className="group relative">

                <LockKeyholeIcon
                  size={20}
                  color="currentColor"
                  duration={1.2}
                  className={iconClass}
                />

                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  autoComplete={
                    activeTab === "login"
                      ? "current-password"
                      : "new-password"
                  }
                  required
                  className={inputClass}
                />

                {/* Password Toggle */}

                <button
                  type="button"
                  onClick={() => setShowPass((prev) => !prev)}
                  aria-label={
                    showPass ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AEB3C2] transition-colors hover:text-[#233A95]"
                >
                  {showPass ? (
                    <EyeOffIcon size={20} duration={1.2} />
                  ) : (
                    <EyeIcon size={20} duration={1.2} />
                  )}
                </button>

              </div>

              {/* REMEMBER / FORGOT */}

              {activeTab === "login" && (
                <div className="flex items-center justify-between gap-2 py-1 text-sm">

                  <label className="flex cursor-pointer items-center gap-2 text-[#555D70]">
                    <input
                      type="checkbox"
                      name="remember"
                      className="h-4 w-4 cursor-pointer accent-[#233A95]"
                    />
                    Remember me
                  </label>

                  <Link
                    href="/forgot-password"
                    className="font-medium text-[#29BDF2] transition hover:text-[#233A95] hover:underline"
                  >
                    Forgot Password?
                  </Link>

                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="h-[52px] w-full rounded-xl bg-[#233A95] text-[16px] font-semibold text-white shadow-[0_5px_15px_rgba(35,58,149,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#29BDF2] hover:shadow-lg hover:shadow-[#29BDF2]/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? activeTab === "login"
                    ? "Logging in..."
                    : "Registering..."
                  : activeTab === "login"
                    ? "Login"
                    : "Create Account"}
              </button>

            </form>

            {/* FOOTER */}

            <div className="mt-6 text-center text-xs text-[#A0A7B5]">
              {activeTab === "login"
                ? "Welcome back to Blinko."
                : "Start your shopping journey with Blinko."}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
