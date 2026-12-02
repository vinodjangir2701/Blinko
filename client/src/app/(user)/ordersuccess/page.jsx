
"use client";

import React from "react";
import Link from "next/link";
import {
  LuCheck,
  LuArrowRight,
  LuHouse,
} from "react-icons/lu";

export default function OrderSuccessPage() {
  // Static demo data
  const order = {
    id: "BLK-58294",
    items: 2,
    deliveryTime: "3–5 Business Days",
    address: "Delivery Address",
    paymentMethod: "Cash on Delivery",
    total: 2499,
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  const summary = [
    { label: "Order ID", value: `#${order.id}` },
    { label: "Ordered", value: `${order.items} Items` },
    { label: "Delivery Time", value: order.deliveryTime },
    { label: "Address", value: order.address },
    { label: "Payment Method", value: order.paymentMethod },
  ];

  return (
    <main className="min-h-screen bg-[#F7F8FB] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-[560px]">

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-[0_15px_60px_rgba(35,58,149,0.07)] border border-[#E5E7EF] overflow-hidden">

          {/* Success Header */}
          <div className="relative bg-gradient-to-b from-[#EAF8F3] via-[#F5FCFA] to-white px-6 pt-10 pb-8 text-center overflow-hidden">

            {/* Decorative Glow */}
            <div className="absolute w-48 h-48 rounded-full bg-[#29BDF2]/10 blur-3xl top-[-70px] left-1/2 -translate-x-1/2" />

            {/* Success Icon */}
            <div className="relative w-[116px] h-[116px] mx-auto mb-7 flex items-center justify-center rounded-full bg-[#16A34A]/[0.08]">

              <div className="w-[88px] h-[88px] rounded-full bg-gradient-to-br from-[#28C779] to-[#11995A] shadow-[0_10px_30px_rgba(22,163,74,0.25)] flex items-center justify-center">

                <LuCheck
                  size={46}
                  strokeWidth={3.5}
                  className="text-white"
                />

              </div>
            </div>

            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#16A34A]">
              Order Confirmed
            </span>

            <h1 className="text-[27px] sm:text-[32px] font-extrabold tracking-tight text-[#202435] mt-3">
              Order Placed Successfully!
            </h1>

            <p className="text-sm text-[#8B90A1] leading-6 max-w-[390px] mx-auto mt-3">
              Thank you for your purchase. Your order has been successfully
              placed and is being prepared for shipment.
            </p>

          </div>

          {/* Order Summary */}
          <div className="px-5 sm:px-7 pb-7">

            <div className="border border-[#E5E7EF] rounded-xl overflow-hidden">

              {/* Summary Heading */}
              <div className="px-5 py-4 border-b border-[#E5E7EF]">
                <h2 className="text-[18px] font-bold text-[#202435]">
                  Order Summary
                </h2>
              </div>

              {/* Summary Details */}
              <div className="px-5 py-5 space-y-5">

                {summary.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-[#8B90A1]">
                      {item.label}
                    </span>

                    <span className="text-[#202435] font-semibold text-right">
                      {item.value}
                    </span>
                  </div>
                ))}

                {/* Total */}
                <div className="border-t border-dashed border-[#E5E7EF] pt-5 flex items-center justify-between">
                  <span className="font-bold text-[#202435]">
                    TOTAL
                  </span>

                  <span className="text-xl font-extrabold text-[#233A95]">
                    {formatPrice(order.total)}
                  </span>
                </div>

              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 space-y-3">

              <Link
                href="/"
                className="group w-full flex items-center justify-center gap-2 bg-[#233A95] hover:bg-[#29BDF2] text-white rounded-full py-4 text-sm font-bold tracking-wide transition-all duration-300 hover:shadow-[0_8px_20px_rgba(35,58,149,0.20)]"
              >
                <LuHouse size={17} />
                GO TO HOME
              </Link>

              <Link
                href="/account/orders"
                className="w-full flex items-center justify-center gap-2 bg-white border border-[#233A95]/40 hover:border-[#233A95] hover:bg-[#F7F8FB] text-[#233A95] rounded-full py-4 text-sm font-bold tracking-wide transition-all duration-300"
              >
                TRACK ORDER
                <LuArrowRight size={17} />
              </Link>

            </div>

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#8B90A1] mt-6">
          Thank you for choosing{" "}
          <span className="font-bold text-[#233A95]">
            BLINKO.
          </span>
        </p>

      </div>
    </main>
  );
}
