"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuChevronRight,
  LuMinus,
  LuPlus,
  LuTrash2,
  LuShoppingBag,
  LuArrowRight,
  LuTruck,
  LuShieldCheck,
  LuTag,
} from "react-icons/lu";
import { deleteCart, qtyChange } from "@/Redux/features/cartSlice";
import { deleteFromCart } from "@/Redux/features/cartSlice";
const { useSelector, useDispatch } = require("react-redux");


export default function CartPage() {

  const dispatcher = useDispatch();

  const { cartItems, Original_Total, Final_Total } = useSelector((store) => store.cart);
  const subtotal = cartItems.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
  const originalTotal = cartItems.reduce((total, item) => total + item.originalPrice * item.quantity, 0);

  const shipping = 0;
  const discount = originalTotal - subtotal;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-16 text-[#202435]">
      {/* Breadcrumb */}
      <div className="bg-[#fff]  py-2 my-1">
        <div className="flex items-center gap-2 mx-auto w-full max-w-[1400px] px-4 text-[14px] uppercase text-[#8b90a1]">
          <Link href="/" className="hover:text-[#29bdf2]">
            Home
          </Link>
          <LuChevronRight size={15} />
          <span className="text-[#202435]">Shopping Cart</span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-4 mt-8">

        {/* Page Heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[28px] font-semibold sm:text-[26px]">
              Shopping Cart  ({cartItems.length})
            </h1>
            {/* <p className="mt-1 text-[16px] text-[#8b90a1]">
              There are {cartItems.length} products in your cart.
            </p> */}
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 text-[15px] font-medium text-[#233A95] hover:text-[#29bdf2]"
          >
            <LuShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_360px]">

          {/* Cart Products */}
          <section className="overflow-hidden rounded-md bg-white">

            <div className="flex justify-between items-center border-b border-[#e5e7ef] px-5 py-5 sm:px-7">
              <h2 className="text-[20px] font-semibold">
                Your Products
              </h2>

              <button
                onClick={() => dispatcher(deleteCart())}
                className="text-[#c17878] border-[#ab7777] rounded-full border px-4 py-1.5 flex items-center gap-2 text-[16px] cursor-pointer font-medium">
                Clear Cart
              </button>
            </div>

            {/* Desktop Table Heading */}
            <div className="hidden grid-cols-[1fr_120px_130px_120px_35px] gap-4 border-b border-[#e5e7ef] bg-[#fafbfc32] px-7 py-4 text-[14px] font-medium uppercase text-[#000] md:grid">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span></span>
            </div>

            <div className="divide-y divide-[#e5e7ef]">
              {cartItems?.map((item) => (
                <div
                  key={item._id}
                  className="grid grid-cols-1 gap-4 px-5 py-6 sm:px-7 md:grid-cols-[1fr_120px_130px_120px_35px] md:items-center md:gap-4"
                >
                  {/* Product */}
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-md bg-[#f7f8fb] p-2">
                      <Image
                        src={item?.thumbnail}
                        alt={item.name}
                        width={90}
                        height={90}
                        unoptimized
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0">
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="line-clamp-2 text-[18px] font-medium leading-6 cursor-pointer hover:text-[#29bdf2]">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="mt-2 text-[14px] text-[#00a651]">
                        ● {item.stock}
                      </p>
                      <p className="mt-1 text-[14px] text-[#8b90a1] md:hidden">
                        ${item.finalPrice} / item
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="hidden md:block">
                    <p className="text-[19px] font-medium">
                      ${item.finalPrice?.toFixed(2)}
                    </p>
                    <p className="text-[14px] text-[#a5a9b5] line-through">
                      ${item.originalPrice?.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between md:block">
                    <span className="text-[14px] text-[#8b90a1] md:hidden">
                      Quantity
                    </span>
                    <div className="flex h-8 w-fit items-center rounded-full border border-[#e5e7ef]">
                      <button
                        className="flex h-11 w-11 items-center justify-center text-[#71778a] hover:text-[#233A95]"
                        onClick={() => dispatcher(qtyChange({ id: item._id, flag: "dec" }))}
                      >
                        <LuMinus size={17} />
                      </button>
                      <span className="min-w-7 text-center text-[16px] font-medium">
                        {item.quantity}
                      </span>
                      <button
                        className="flex h-11 w-11 items-center justify-center text-[#71778a] hover:text-[#233A95]"
                        onClick={() => dispatcher(qtyChange({ id: item._id, flag: "inc" }))}
                      >
                        <LuPlus size={17} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="flex items-center justify-between md:block">
                    <span className="text-[14px] text-[#8b90a1] md:hidden">
                      Subtotal
                    </span>
                    <p className="text-[19px] font-semibold text-[#233A95] ml-2">
                      ${(item.finalPrice * item.quantity)?.toFixed(2)}
                    </p>
                  </div>

                  {/* Remove */}
                  <div className="flex justify-end">
                    <button
                      aria-label="Remove product"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full  text-[#e31845] transition"
                      onClick={() => dispatcher(deleteFromCart({ id: item._id }))}
                    >
                      <LuTrash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>


          </section>

          {/* Order Summary */}
          <aside className="space-y-5">

            <div className="rounded-md bg-white p-5 sm:p-6">
              <h2 className="border-b border-[#e5e7ef] pb-4 text-[20px] font-semibold">
                Cart Totals
              </h2>

              <div className="space-y-5 py-5 text-[17px]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">Original Total</span>
                  <span className="font-medium">
                    ${originalTotal?.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">Subtotal</span>
                  <span className="font-medium">
                    ${subtotal?.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">Shipping</span>
                  <span className="font-medium text-[#00a651]">
                    Free
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">Discount</span>
                  <span className="font-medium text-[#e31845]">
                    -${discount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#e5e7ef] py-5">
                <span className="text-[18px] font-semibold">
                  Total
                </span>
                <span className="text-[22px] font-bold text-[#233A95]">
                  ${total?.toFixed(2)}
                </span>
              </div>

              <Link href="/checkout" className="flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#233A95] px-5 text-[16px] font-semibold text-white transition hover:bg-[#192c78]">
                Proceed to Checkout
                <LuArrowRight size={20} />
              </Link>

              <p className="mt-4 text-center text-[13px] text-[#8b90a1]">
                Secure checkout · Safe and encrypted payment
              </p>
            </div>

            {/* Coupon */}
            <div className="rounded-md bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <LuTag size={21} className="text-[#233A95]" />
                <h3 className="text-[18px] font-semibold">
                  Coupon Code
                </h3>
              </div>

              <p className="mb-4 text-[14px] text-[#8b90a1]">
                Enter your coupon code if you have one.
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  className="min-w-0 flex-1 rounded-full border border-[#e5e7ef] px-4 py-3 text-[16px] outline-none focus:border-[#233A95]"
                />
                <button className="rounded-full bg-[#29bdf2] px-5 text-[16px] font-semibold text-white hover:bg-[#233A95]">
                  Apply
                </button>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-5 rounded-md bg-white p-5">
              <div className="flex items-center gap-3">
                <LuTruck size={24} className="shrink-0 text-[#233A95]" />
                <div>
                  <p className="text-[17px] font-semibold">Free Shipping</p>
                  <p className="text-[14px] text-[#8b90a1]">
                    On eligible orders
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <LuShieldCheck size={24} className="shrink-0 text-[#233A95]" />
                <div>
                  <p className="text-[17px] font-semibold">Secure Payment</p>
                  <p className="text-[14px] text-[#8b90a1]">
                    100% secure checkout
                  </p>
                </div>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </main>
  );
}