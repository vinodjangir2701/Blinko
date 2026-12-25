"use client";
import "../../globals.css";
import { Suspense, useEffect, useState } from "react";
import { ToastContainer } from 'react-toastify';

import Sidebar from "@/app/components/admin/Sidebar";
import Header from "@/app/components/admin/Header";



export default function DashboardShell({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // While the mobile drawer is open: lock page scroll, close on Escape
  // and close when the screen grows to desktop width.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMobileOpen(false);
    const onKeyDown = (e) => e.key === "Escape" && close();
    const onChange = (e) => e.matches && close();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      // theme="light"
      // transition={Bounce}
      />
      <Suspense fallback={<p>Loading sidebar...</p>}>
        <Sidebar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />
      </Suspense>
        {mobileOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-20 bg-black/40 md:hidden"
          />
        )}
        <div className={`min-w-0 flex-1 flex flex-col transition-all duration-300 ${isOpen ? "md:ml-[220px]" : "md:ml-[88px]"}`}>
          <Header onMenuClick={() => setMobileOpen(true)} />
          <main className="min-w-0 p-3 sm:p-4 lg:p-6 overflow-y-auto md:h-[calc(100vh-64px)]">
            <Suspense fallback={<div>Loading...</div>}>
              {children}
            </Suspense>
          </main>
        </div>
      </>
      );
}