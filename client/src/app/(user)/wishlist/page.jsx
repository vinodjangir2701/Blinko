
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LuChevronRight, LuTrash2, LuShoppingBag, LuShoppingCart, } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import { deleteWishlist, deleteFromWishlist, wishlistItemMoveToCart } from "@/Redux/features/cartSlice";


export default function WishlistPage() {

  const { wishlistItems } = useSelector((state) => state.cart);
  const dispatcher = useDispatch();

  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-16 text-[#202435]">

      {/* Breadcrumb */}
      <div className="bg-white py-2 my-1">
        <div className="flex items-center gap-2 mx-auto w-full max-w-[1400px] px-4 text-[14px] uppercase text-[#8b90a1]">

          <Link href="/" className="hover:text-[#29bdf2]">
            Home
          </Link>

          <LuChevronRight size={15} />

          <span className="text-[#202435]">
            Wishlist
          </span>

        </div>
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-4 mt-8">

        {/* Page Heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[28px] font-semibold sm:text-[26px]">
              My Wishlist ({wishlistItems.length})
            </h1>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 text-[15px] font-medium text-[#233A95] hover:text-[#29bdf2]"
          >
            <LuShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>

        {/* Wishlist Products */}
        <section className="w-full overflow-hidden rounded-md bg-white">

          {/* Section Heading */}
          <div className="flex justify-between items-center border-b border-[#e5e7ef] px-5 py-5 sm:px-7">

            <h2 className="text-[20px] font-semibold">
              Saved Products
            </h2>

            <button
              className="text-[#c17878] border-[#ab7777] rounded-full border px-4 py-1.5 flex items-center gap-2 text-[16px] cursor-pointer font-medium"
              onClick={() => dispatcher(deleteWishlist())}
            >
              Clear Wishlist
            </button>

          </div>

          {/* Desktop Table Heading */}
          <div className="hidden grid-cols-[1fr_110px_200px_150px] gap-4 border-b border-[#e5e7ef] bg-[#fafbfc32] px-7 py-4 text-[14px] font-medium uppercase text-[#000] md:grid">
            <span>Product</span>
            <span>Price</span>
            <span>Availability</span>
            <span></span>
          </div>

          {/* Wishlist Items */}
          <div className="divide-y divide-[#e5e7ef]">

            {wishlistItems?.map((item) => (

              <div
                key={item._id}
                className="grid grid-cols-1 gap-4 px-5 py-6 sm:px-7 md:grid-cols-[1fr_110px_200px_150px] md:items-center md:gap-4"
              >

                {/* Product */}
                <div className="flex min-w-0 items-center gap-4">

                  <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center rounded-md bg-[#f7f8fb] p-2">
                    <Image
                      src={item.thumbnail}
                      alt={item.name}
                      width={90}
                      height={90}
                      unoptimized
                      className="h-full w-full object-contain"
                    />

                  </div>

                  <div className="min-w-0">

                    <h3 className="line-clamp-2 text-[18px] font-medium leading-6 hover:text-[#29bdf2]">
                      {item.name}
                    </h3>

                    <p
                      className={`mt-2 text-[14px] ${item.stock === "In Stock"
                          ? "text-[#00a651]"
                          : "text-[#e31845]"
                        }`}
                    >
                      ● {item.stock}
                    </p>

                    <p className="mt-1 text-[14px] text-[#8b90a1] md:hidden">
                      ${item.finalPrice.toFixed(2)}
                    </p>

                  </div>

                </div>

                {/* Price */}
                <div className="hidden md:block">

                  <p className="text-[19px] font-medium">
                    ${item.finalPrice.toFixed(2)}
                  </p>

                  <p className="text-[14px] text-[#a5a9b5] line-through">
                    ${item.originalPrice.toFixed(2)}
                  </p>

                </div>

                {/* Availability / Add to Cart */}
                <div className="flex items-center justify-between md:block">

                  <span className="text-[14px] text-[#8b90a1] md:hidden">
                    Availability
                  </span>

                  <button
                    onClick={() => dispatcher(wishlistItemMoveToCart(item))}
                    className={`flex h-[42px] items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold transition ${item.status === true
                        ? "bg-[#233A95] text-white hover:bg-[#192c78] cursor-pointer"
                        : "bg-[#e5e7ef] text-[#8b90a1] cursor-not-allowed"
                      }`}
                  >
                    <LuShoppingCart size={17} />
                    Move to Cart
                  </button>


                </div>

                {/* Remove */}
                <div className="flex justify-center">

                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#e31845] transition"
                    onClick={() => dispatcher(deleteFromWishlist({ id: item._id }))}
                  >
                    <LuTrash2 size={20} />
                  </button>

                </div>

                 

              </div>

            ))}

          </div>

        </section>

      </div>

    </main>
  );
}
