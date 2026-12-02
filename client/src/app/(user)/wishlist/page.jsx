
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuChevronRight,
  LuTrash2,
  LuShoppingBag,
  LuShoppingCart,
  LuArrowRight,
} from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteWishlist,
  deleteFromWishlist,
  wishlistItemMoveToCart,
} from "@/Redux/features/cartSlice";

export default function WishlistPage() {
  const { wishlistItems = [] } = useSelector((state) => state.cart);
  const dispatcher = useDispatch();

  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-10 sm:pb-16 text-[#202435]">

      {/* Breadcrumb */}
      <div className="bg-white py-2 my-1">
        <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-4 text-[12px] uppercase text-[#8b90a1] sm:text-[14px]">

          <Link href="/" className="transition hover:text-[#29bdf2]">
            Home
          </Link>

          <LuChevronRight size={14} />

          <span className="text-[#202435]">
            Wishlist
          </span>
        </div>
      </div>

      <div className="mx-auto mt-5 w-full max-w-[1400px] px-3 sm:mt-8 sm:px-4">

        {/* Page Heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">

          <div>
            <h1 className="text-[21px] font-semibold sm:text-[26px] lg:text-[28px]">
              My Wishlist ({wishlistItems.length})
            </h1>

            <p className="mt-1 text-[13px] text-[#8b90a1] sm:text-[14px]">
              Your favourite products saved for later
            </p>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-1.5 text-[13px] font-medium text-[#233A95] transition hover:text-[#29bdf2] sm:gap-2 sm:text-[15px]"
          >
            <LuShoppingBag size={17} />
            Continue Shopping
            <LuArrowRight size={15} />
          </Link>

        </div>

        {/* Wishlist Section */}
        <section className="w-full overflow-hidden rounded-lg border border-[#e5e7ef] bg-white">

          {/* Section Heading */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7ef] px-3 py-4 sm:px-6 sm:py-5">

            <div>
              <h2 className="text-[17px] font-semibold sm:text-[20px]">
                Saved Products
              </h2>

              <p className="mt-0.5 text-[12px] text-[#8b90a1] sm:text-[13px]">
                {wishlistItems.length} items in your wishlist
              </p>
            </div>

            {wishlistItems.length > 0 && (
              <button
                type="button"
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f1dada] px-3 py-2 text-[12px] font-medium text-[#c17878] transition hover:bg-[#fff5f5] sm:px-4 sm:text-[14px]"
                onClick={() => dispatcher(deleteWishlist())}
              >
                <LuTrash2 size={15} />
                Clear Wishlist
              </button>
            )}

          </div>

          {/* Desktop Table Heading */}
          {wishlistItems.length > 0 && (
            <div className="hidden grid-cols-[minmax(0,1fr)_110px_200px_60px] items-center gap-4 border-b border-[#e5e7ef] bg-[#fafbfc] px-7 py-4 text-[13px] font-semibold uppercase tracking-wide text-[#687080] lg:grid">

              <span>Product</span>
              <span>Price</span>
              <span>Availability</span>
              <span></span>

            </div>
          )}

          {/* Wishlist Items */}
          <div className="divide-y divide-[#e5e7ef]">

            {wishlistItems.length > 0 ? (
              wishlistItems.map((item) => (

                <div
                  key={item._id}
                  className="grid grid-cols-1 gap-3 px-3 py-4 sm:px-5 sm:py-5 lg:grid-cols-[minmax(0,1fr)_110px_200px_60px] lg:items-center lg:gap-4 lg:px-7 lg:py-6"
                >

                  {/* Product */}
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">

                    <div className="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-lg bg-[#f7f8fb] p-2 sm:h-[100px] sm:w-[100px]">

                      <Image
                        src={item.thumbnail}
                        alt={item.name}
                        width={90}
                        height={90}
                        unoptimized
                        className="h-full w-full object-contain"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <h3 className="line-clamp-2 text-[14px] font-medium leading-5 transition hover:text-[#29bdf2] sm:text-[17px] sm:leading-6 lg:text-[18px]">
                        {item.name}
                      </h3>

                      <p
                        className={`mt-1.5 text-[12px] font-medium sm:text-[14px] ${
                          item.stock === "In Stock"
                            ? "text-[#00a651]"
                            : "text-[#e31845]"
                        }`}
                      >
                        ● {item.stock}
                      </p>

                      {/* Mobile Price */}
                      <div className="mt-1 flex items-center gap-2 lg:hidden">

                        <span className="text-[15px] font-semibold text-[#202435]">
                          ${Number(item.finalPrice).toFixed(2)}
                        </span>

                        {item.originalPrice > item.finalPrice && (
                          <span className="text-[12px] text-[#a5a9b5] line-through">
                            ${Number(item.originalPrice).toFixed(2)}
                          </span>
                        )}

                      </div>

                    </div>

                    {/* Mobile Remove Button */}
                    <button
                      type="button"
                      aria-label="Remove from wishlist"
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#e31845] transition hover:bg-[#fff1f1] lg:hidden"
                      onClick={() =>
                        dispatcher(deleteFromWishlist({ id: item._id }))
                      }
                    >
                      <LuTrash2 size={18} />
                    </button>

                  </div>

                  {/* Desktop Price */}
                  <div className="hidden lg:block">

                    <p className="text-[18px] font-semibold">
                      ${Number(item.finalPrice).toFixed(2)}
                    </p>

                    {item.originalPrice > item.finalPrice && (
                      <p className="text-[13px] text-[#a5a9b5] line-through">
                        ${Number(item.originalPrice).toFixed(2)}
                      </p>
                    )}

                  </div>

                  {/* Add to Cart */}
                  <div className="flex items-center justify-between gap-3 lg:block">

                    <span className="text-[12px] text-[#8b90a1] lg:hidden">
                      Availability
                    </span>

                    <button
                      type="button"
                      disabled={item.status !== true}
                      onClick={() => dispatcher(wishlistItemMoveToCart(item))}
                      className={`flex h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition sm:h-[42px] sm:gap-2 sm:px-4 sm:text-[14px] ${
                        item.status === true
                          ? "bg-[#233A95] text-white hover:bg-[#192c78]"
                          : "cursor-not-allowed bg-[#e5e7ef] text-[#8b90a1]"
                      }`}
                    >
                      <LuShoppingCart size={16} />
                      Move to Cart
                    </button>

                  </div>

                  {/* Desktop Remove */}
                  <div className="hidden justify-center lg:flex">

                    <button
                      type="button"
                      aria-label="Remove from wishlist"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#e31845] transition hover:bg-[#fff1f1]"
                      onClick={() =>
                        dispatcher(deleteFromWishlist({ id: item._id }))
                      }
                    >
                      <LuTrash2 size={19} />
                    </button>

                  </div>

                </div>

              ))
            ) : (

              /* Empty Wishlist */
              <div className="flex flex-col items-center justify-center px-4 py-14 text-center sm:py-20">

                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f5ff] text-[#233A95] sm:h-20 sm:w-20">
                  <LuShoppingBag size={30} />
                </div>

                <h3 className="text-[18px] font-semibold sm:text-[21px]">
                  Your wishlist is empty
                </h3>

                <p className="mt-2 max-w-[320px] text-[13px] leading-6 text-[#8b90a1] sm:text-[14px]">
                  You havent saved any products yet. Explore our collection
                  and save your favourite products.
                </p>

                <Link
                  href="/shop"
                  className="mt-5 flex items-center gap-2 rounded-full bg-[#233A95] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#192c78]"
                >
                  Explore Products
                  <LuArrowRight size={16} />
                </Link>

              </div>

            )}

          </div>

        </section>

      </div>

    </main>
  );
}
