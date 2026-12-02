import { Suspense } from "react";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import MyAccountAside from "@/app/components/users/MyAccountAside";
import Spinner from "@/app/components/users/Spinner";

export default function AccountLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-16 text-[#202435]">
      <div className="bg-white py-2 my-0 sm:my-1">
        <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-4 text-[14px] uppercase text-[#8b90a1]">
          <Link href="/" className="hover:text-[#29bdf2]">
            Home
          </Link>
          <LuChevronRight size={15} />
          <span className="text-[#202435]">account</span>
        </div>
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-[1400px] grid-cols-1 gap-7 px-4 lg:grid-cols-[260px_1fr]">
        <MyAccountAside />

        <section className="min-w-0">
          <Suspense fallback={<Spinner text="Loading..." />}>
            {children}
          </Suspense>
        </section>
      </div>
    </main>
  );
}