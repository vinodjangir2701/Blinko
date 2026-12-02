
"use client";

import React from "react";
import Link from "next/link";
import { UserRound, Package, Heart, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";
import LogOutBtn from "./LogOutBtn";

const myTab = [
  {
    label: "My Profile",
    href: "/account",
    icon: UserRound,
  },
  {
    label: "Orders",
    href: "/account/orders",
    icon: Package,
  },
  {
    label: "Wishlist",
    href: "/account/wishlist",
    icon: Heart,
  },
  {
    label: "Addresses",
    href: "/account/addresses",
    icon: MapPin,
  },
];

export default function MyAccountAside() {
  const pathname = usePathname();

  return (
    <aside className="h-fit rounded-md bg-white p-4">

      {/* User Info */}
      <div className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf9ff72] text-[#29bdf2]">
          <UserRound size={25} />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-[18px] font-semibold text-gray-900">
            Vinod Jangid
          </h3>

          <p className="text-[15px] text-gray-500">
            Welcome back!
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-1">
        {myTab.map((item, i) => {
          const isActive = pathname === item.href || (item.href !== "/account" && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={i}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-[17.5px] font-medium transition-colors
                ${isActive
                  ? "bg-[#29BDF2] font-bold text-white font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-[#29bdf2]"
                }`}
            >
              <item.icon size={21} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="mt-6 border-t border-gray-100 pt-6">
        <LogOutBtn />
      </div>

    </aside>
  );
}
