"use client";
import React from 'react'
import { useDispatch } from "react-redux";
import { addToCart } from "@/Redux/features/cartSlice";
import Link from 'next/link';
import { CheckCheck } from 'lucide-react';
import { LuShoppingCart } from 'react-icons/lu';
const { useSelector } = require("react-redux");

export default function AddToCartBtn({ product, inStock, ProductImgBaseUrl }) {


  const dispatcher = useDispatch();
  const { cartItems } = useSelector((store) => store.cart);

  const selectedCart = cartItems.find((item) => item._id === product._id);
  const { _id, slug } = product;

  return (
    <div>
      {
        inStock ?
          (
            <button
              type="button"
              disabled={selectedCart}
              onClick={() =>
                dispatcher(
                  addToCart({
                    ...product,
                    thumbnail: ProductImgBaseUrl + product.thumbnail,
                    quantity: 1,
                  })
                )
              }
              className={`flex h-10 sm:h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2 text-[13px] sm:text-[15px] font-medium transition-all duration-200
                  ${selectedCart
                  ? "cursor-not-allowed border-gray-200 bg-gray-200 text-gray-500"
                  : "border-[#29bdf2] bg-white text-[#29bdf2] hover:border-[#233A95] hover:bg-[#233A95] hover:text-white group-hover:border-[#233A95] group-hover:bg-[#233A95] group-hover:text-white"
                }`}
            >
              {
                selectedCart
                  ?
                  <>
                    <CheckCheck size={18} /> Added
                  </>

                  :
                  <>
                    <LuShoppingCart size={18} strokeWidth={2}/> Add to cart
                  </>
              }
            </button>
          ) : (
            <Link
              href={`/product/${slug || _id}`}
              className="flex h-10 sm:h-12 w-full items-center justify-center rounded-full border border-[#29bdf2] text-[13px] sm:text-[15px] font-medium text-[#29bdf2] transition hover:bg-[#233A95] hover:text-white"
            > Read more
            </Link>
          )}
    </div>
  )
}
