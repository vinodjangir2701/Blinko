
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
    <main >
      <div className="rounded-md bg-white p-8">

        {/* Wishlist Products */}
        <section className="w-full overflow-hidden rounded-md bg-white">

          {/* Section Heading */}
          <div className="flex justify-between items-center border-b border-[#e5e7ef] pb-4">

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
          <div className="hidden grid-cols-[1fr_110px_200px_50px] gap-4 border-b border-[#e5e7ef] bg-[#fafbfc32]  py-4 text-[14px] font-medium uppercase text-[#000] md:grid">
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
                className="grid grid-cols-1 gap-4  py-6   md:grid-cols-[1fr_110px_200px_50px] md:items-center md:gap-4"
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
                    className={`flex h-[42px] items-center justify-center gap-2 rounded-full px-4 text-[16px] font-semibold transition ${item.status === true
                        ? "border-2 border-[#233A95] text-[#233A95] hover:bg-[#192c78] hover:text-white cursor-pointer"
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
