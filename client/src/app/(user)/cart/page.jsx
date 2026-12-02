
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

import { useSelector, useDispatch } from "react-redux";
import {
  deleteCart,
  qtyChange,
  deleteFromCart,
} from "@/Redux/features/cartSlice";

export default function CartPage() {
  const dispatcher = useDispatch();

  const { cartItems = [] } = useSelector((store) => store.cart);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.finalPrice || 0) * Number(item.quantity || 0),
    0
  );

  const originalTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.originalPrice || 0) * Number(item.quantity || 0),
    0
  );

  const shipping = 0;
  const discount = originalTotal - subtotal;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-10 text-[#202435] sm:pb-16">

      {/* Breadcrumb */}
      <div className="sm:my-1 bg-white py-2">
        <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-3 text-[13px] uppercase text-[#8b90a1] sm:px-4 sm:text-[14px]">

          <Link href="/" className="transition hover:text-[#29bdf2]">
            Home
          </Link>

          <LuChevronRight size={15} />

          <span className="text-[#202435]">
            Shopping Cart
          </span>

        </div>
      </div>

      <div className="mx-auto mt-5 w-full max-w-[1400px] px-3 sm:mt-8 sm:px-4">

        {/* Page Heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">

          <div>
            <h1 className="text-[23px] font-semibold sm:text-[26px] lg:text-[28px]">
              Shopping Cart ({cartItems.length})
            </h1>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-1.5 text-[14px] font-medium text-[#233A95] transition hover:text-[#29bdf2] sm:gap-2 sm:text-[15px]"
          >
            <LuShoppingBag size={18} />
            Continue Shopping
          </Link>

        </div>

        {/* Cart Layout */}
        <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">

          {/* Cart Products */}
          <section className="min-w-0 overflow-hidden rounded-lg border border-[#e5e7ef] bg-white">

            {/* Section Heading */}
            <div className="flex items-center justify-between gap-2 border-b border-[#e5e7ef] px-3 py-4 sm:px-6 sm:py-5">

              <div>
                <h2 className="text-[21px] font-semibold sm:text-[23px]">
                  Your Products
                </h2>

                <p className="mt-0.5 text-[12px] text-[#8b90a1] sm:text-[13px]">
                  {cartItems.length} items in your cart
                </p>
              </div>

              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => dispatcher(deleteCart())}
                  className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#e5dada] px-3 py-2 text-[12px] font-medium text-[#c17878] transition hover:bg-[#fff5f5] sm:gap-2 sm:px-4 sm:text-[14px]"
                >
                  <LuTrash2 size={15} />
                  Clear Cart
                </button>
              )}

            </div>

            {/* Desktop Table Heading */}
            {cartItems.length > 0 && (
              <div className="hidden grid-cols-[minmax(0,1fr)_110px_130px_120px_35px] items-center gap-4 border-b border-[#e5e7ef] bg-[#fafbfc] px-7 py-4 text-[13px] font-semibold uppercase tracking-wide text-[#687080] md:grid">

                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span></span>

              </div>
            )}

            {/* Cart Items */}
            <div className="divide-y divide-[#e5e7ef]">

              {cartItems.length > 0 ? (
                cartItems.map((item) => (

                  <div
                    key={item._id}
                    className="grid grid-cols-1 gap-3 px-3 py-4 sm:gap-4 sm:px-5 sm:py-5 md:grid-cols-[minmax(0,1fr)_110px_130px_120px_35px] md:items-center md:gap-4 md:px-7 md:py-6"
                  >

                    {/* Product */}
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                      <div className="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-lg bg-[#f7f8fb] p-2 sm:h-[100px] sm:w-[100px]">

                        <Image
                          src={item?.thumbnail}
                          alt={item.name}
                          width={90}
                          height={90}
                          unoptimized
                          className="h-full w-full object-contain"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <Link href={`/product/${item.slug}`}>
                          <h3 className="line-clamp-2 cursor-pointer text-[15px] font-medium leading-5 transition hover:text-[#29bdf2] sm:text-[17px] sm:leading-6 md:text-[18px]">
                            {item.name}
                          </h3>
                        </Link>

                        <p className="mt-1.5 text-[13px] text-[#00a651] sm:text-[14px]">
                          ● {item.stock}
                        </p>

                        {/* Mobile Price */}
                        <div className="mt-1 flex items-center gap-2 md:hidden">

                          <span className="text-[15px] font-semibold text-[#202435]">
                            ${Number(item.finalPrice || 0).toFixed(2)}
                          </span>

                          {item.originalPrice > item.finalPrice && (
                            <span className="text-[12px] text-[#a5a9b5] line-through">
                              ${Number(item.originalPrice || 0).toFixed(2)}
                            </span>
                          )}

                        </div>

                      </div>

                      {/* Mobile Remove */}
                      <button
                        type="button"
                        aria-label="Remove product"
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#e31845] transition hover:bg-[#fff1f1] md:hidden"
                        onClick={() =>
                          dispatcher(deleteFromCart({ id: item._id }))
                        }
                      >
                        <LuTrash2 size={18} />
                      </button>

                    </div>

                    {/* Desktop Price */}
                    <div className="hidden md:block">

                      <p className="text-[17px] font-medium lg:text-[19px]">
                        ${Number(item.finalPrice || 0).toFixed(2)}
                      </p>

                      {item.originalPrice > item.finalPrice && (
                        <p className="text-[13px] text-[#a5a9b5] line-through">
                          ${Number(item.originalPrice || 0).toFixed(2)}
                        </p>
                      )}

                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between md:block">

                      <span className="text-[13px] text-[#8b90a1] md:hidden">
                        Quantity
                      </span>

                      <div className="flex h-9 w-fit items-center rounded-full border border-[#e5e7ef] sm:h-10">

                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 items-center justify-center text-[#71778a] transition hover:text-[#233A95] sm:h-10 sm:w-10"
                          onClick={() =>
                            dispatcher(
                              qtyChange({ id: item._id, flag: "dec" })
                            )
                          }
                        >
                          <LuMinus size={16} />
                        </button>

                        <span className="min-w-7 text-center text-[15px] font-semibold sm:text-[16px]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center text-[#71778a] transition hover:text-[#233A95] sm:h-10 sm:w-10"
                          onClick={() =>
                            dispatcher(
                              qtyChange({ id: item._id, flag: "inc" })
                            )
                          }
                        >
                          <LuPlus size={16} />
                        </button>

                      </div>

                    </div>

                    {/* Subtotal */}
                    <div className="flex items-center justify-between md:block">

                      <span className="text-[13px] text-[#8b90a1] md:hidden">
                        Subtotal
                      </span>

                      <p className="text-[16px] font-semibold text-[#233A95] sm:text-[18px] md:ml-0 lg:text-[19px]">
                        ${(item.finalPrice * item.quantity).toFixed(2)}
                      </p>

                    </div>

                    {/* Desktop Remove */}
                    <div className="hidden justify-center md:flex">

                      <button
                        type="button"
                        aria-label="Remove product"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#e31845] transition hover:bg-[#fff1f1]"
                        onClick={() =>
                          dispatcher(deleteFromCart({ id: item._id }))
                        }
                      >
                        <LuTrash2 size={19} />
                      </button>

                    </div>

                  </div>

                ))
              ) : (

                /* Empty Cart */
                <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:py-16">

                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f5ff] text-[#233A95] sm:h-20 sm:w-20">
                    <LuShoppingBag size={30} />
                  </div>

                  <h3 className="text-[18px] font-semibold sm:text-[21px]">
                    Your cart is empty
                  </h3>

                  <p className="mt-2 max-w-[300px] text-[13px] leading-6 text-[#8b90a1] sm:text-[14px]">
                    Looks like you havent added anything to your cart yet.
                  </p>

                  <Link
                    href="/shop"
                    className="mt-5 flex items-center gap-2 rounded-full bg-[#233A95] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#192c78]"
                  >
                    Start Shopping
                    <LuArrowRight size={17} />
                  </Link>

                </div>

              )}

            </div>

          </section>

          {/* Order Summary */}
          <aside className="min-w-0 space-y-4 sm:space-y-5">

            {/* Cart Totals */}
            <div className="rounded-lg border border-[#e5e7ef] bg-white p-4 sm:p-6">

              <h2 className="border-b border-[#e5e7ef] pb-4 text-[19px] font-semibold sm:text-[20px]">
                Cart Totals
              </h2>

              <div className="space-y-4 py-5 text-[15px] sm:space-y-5 sm:text-[17px]">

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">
                    Original Total
                  </span>

                  <span className="font-medium">
                    ${originalTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">
                    Subtotal
                  </span>

                  <span className="font-medium">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">
                    Shipping
                  </span>

                  <span className="font-medium text-[#00a651]">
                    Free
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#8b90a1]">
                    Discount
                  </span>

                  <span className="font-medium text-[#e31845]">
                    -${discount.toFixed(2)}
                  </span>
                </div>

              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#e5e7ef] py-5">

                <span className="text-[17px] font-semibold sm:text-[18px]">
                  Total
                </span>

                <span className="text-[22px] font-bold text-[#233A95] sm:text-[24px]">
                  ${total.toFixed(2)}
                </span>

              </div>

              <Link
                href="/checkout"
                className={`flex h-[50px] w-full items-center justify-center gap-2 rounded-full px-4 text-[15px] font-semibold text-white transition sm:h-[54px] sm:text-[16px] ${
                  cartItems.length > 0
                    ? "bg-[#233A95] hover:bg-[#192c78]"
                    : "pointer-events-none bg-[#a5a9b5]"
                }`}
              >
                Proceed to Checkout
                <LuArrowRight size={19} />
              </Link>

              <p className="mt-4 text-center text-[12px] leading-5 text-[#8b90a1] sm:text-[13px]">
                Secure checkout · Safe and encrypted payment
              </p>

            </div>

            {/* Coupon */}
            <div className="rounded-lg border border-[#e5e7ef] bg-white p-4 sm:p-6">

              <div className="mb-3 flex items-center gap-2 sm:mb-4">
                <LuTag size={21} className="text-[#233A95]" />

                <h3 className="text-[17px] font-semibold sm:text-[18px]">
                  Coupon Code
                </h3>
              </div>

              <p className="mb-4 text-[13px] text-[#8b90a1] sm:text-[14px]">
                Enter your coupon code if you have one.
              </p>

              <div className="flex gap-2">

                <input
                  type="text"
                  placeholder="Coupon code"
                  className="min-w-0 flex-1 rounded-full border border-[#e5e7ef] px-3 py-3 text-[15px] outline-none transition placeholder:text-[#8b90a1] focus:border-[#233A95] sm:px-4 sm:text-[16px]"
                />

                <button
                  type="button"
                  className="shrink-0 rounded-full bg-[#29bdf2] px-4 text-[14px] font-semibold text-white transition hover:bg-[#233A95] sm:px-5 sm:text-[16px]"
                >
                  Apply
                </button>

              </div>

            </div>

            {/* Benefits */}
            <div className="space-y-4 rounded-lg border border-[#e5e7ef] bg-white p-4 sm:space-y-5 sm:p-5">

              <div className="flex items-center gap-3">

                <LuTruck size={24} className="shrink-0 text-[#233A95]" />

                <div>
                  <p className="text-[16px] font-semibold sm:text-[17px]">
                    Free Shipping
                  </p>

                  <p className="text-[13px] text-[#8b90a1] sm:text-[14px]">
                    On eligible orders
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-3">

                <LuShieldCheck size={24} className="shrink-0 text-[#233A95]" />

                <div>
                  <p className="text-[16px] font-semibold sm:text-[17px]">
                    Secure Payment
                  </p>

                  <p className="text-[13px] text-[#8b90a1] sm:text-[14px]">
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
