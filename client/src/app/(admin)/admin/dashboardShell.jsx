"use client";
import "../../globals.css";
import { Suspense, useState } from "react";
import { ToastContainer } from 'react-toastify';

import Sidebar from "@/app/components/admin/Sidebar";
import Header from "@/app/components/admin/Header";



export default function DashboardShell({ children }) {
  const [isOpen, setIsOpen] = useState(true);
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
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      </Suspense>
        <div className={`flex-1 flex flex-col transition-all duration-300 ${isOpen ? "ml-55" : "ml-22"}`}>
          <Header />
          <main className="p-6 overflow-y-auto h-[calc(100vh-100px)]">
            <Suspense fallback={<div>Loading...</div>}>
            {children}
            </Suspense>
          </main>
        </div>
      </>
      );
}
