"use client";
import { toast } from "react-toastify";

export default function Newsletter() {
  // backend में subscribe API बनने के बाद यहाँ call करें
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.info("Newsletter is coming soon.");
  };

  return (
    <section className="mx-auto w-full max-w-[1400px] px-4">
      <div className="rounded-xl bg-[#233A95] px-5 py-8 text-center text-white sm:py-10 bg-[url('/homebg.png')] ">
        <h2 className="text-[20px] font-bold sm:text-2xl">Get offers in your inbox</h2>
        <p className="mt-2 text-sm text-white/80">New arrivals and deals, straight to your email.</p>
        <form onSubmit={handleSubmit} className="mx-auto mt-5 flex max-w-[680px] flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            aria-label="Email address"
            placeholder="Enter your email"
            className="h-12 w-full rounded-full bg-white px-5 text-[#202435] outline-none"
          />
          <button type="submit" className="h-12 shrink-0 rounded-full bg-[#29bdf2] px-7 font-semibold">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
