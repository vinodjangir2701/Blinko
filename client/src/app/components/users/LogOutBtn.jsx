"use client";
import React from 'react'
import { logout } from "@/api/apicall";
import { useRouter } from "next/navigation";
import { LogOut } from 'lucide-react';

export default function LogOutBtn() {


  const router = useRouter();
  const handleLogout = async () => {
    const response = await logout();
    if (response.success) {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <div >
      <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-[18px] font-bold border border-red-50 text-red-500 transition-colors hover:bg-red-50"
        >
          <LogOut size={22} />
          Logout
        </button>
    </div>
  )
}
