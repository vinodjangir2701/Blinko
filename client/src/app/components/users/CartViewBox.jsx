import { ShoppingCart } from 'lucide-react';
import React, { useState } from 'react'
import { createPortal } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LuX, LuMinus, LuPlus, LuTrash2, LuShoppingCart, } from "react-icons/lu";
import Link from 'next/link';
import Image from 'next/image';
import { deleteFromCart, qtyChange } from "@/Redux/features/cartSlice";


export default function CartViewBox() {

  const [openModal, setOpenModal] = useState(false);
  const { cartItems } = useSelector((store) => store.cart);
  const dispatcher = useDispatch();

  return (
    <>

      <button onClick={() => setOpenModal(true)}
        className="group flex min-w-[54px] flex-col items-center gap-0 text-black"
      >
        <span className="relative flex h-9 items-center justify-center">
          <ShoppingCart
            size={23}
            strokeWidth={2}
            className="transition-colors group-hover:text-[#29bdf2]"
          />

          <span className="absolute -right-3 -top-0.5 flex h-[24px] min-w-[24px] items-center justify-center rounded-full bg-[#ed2525] px-1 text-[14px] font-bold leading-none text-white">
            {cartItems.length || 0}
          </span>
        </span>

        <span className="hidden md:inline whitespace-nowrap text-[15px] font-medium leading-2">
          Your Cart
        </span>

      </button>

      {openModal && createPortal(

        <div>

          {/* Cart Drawer Overlay */}
          <div
            className={`fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${openModal ? "visible opacity-100" : "invisible opacity-0"
              }`}
            onClick={() => setOpenModal(false)}
          >
            {/* Cart Drawer */}
            <div
              className={`absolute right-0 top-0 flex h-full w-[420px] max-w-[95%] flex-col bg-white shadow-2xl transition-transform duration-500 ease-in-out ${openModal ? "translate-x-0" : "translate-x-full"
                }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#e5e7ef] px-5 py-3">
                <div>
                  <h2 className="text-[18px] font-semibold text-[#202435]">
                    Shopping Cart <span className="text-[#29bdf2] font-medium"> ({cartItems?.length || 0}) </span>
                  </h2>
                </div>

                <button
                  onClick={() => setOpenModal(false)}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f7f8fb] text-[#202435] transition hover:bg-[#e5e7ef]"
                >
                  <LuX size={18} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto">
                {cartItems?.length > 0 
                
                ? 
                (
                  cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex gap-3 border-b border-[#e5e7ef] px-5 py-4"
                    >
                      {/* Product Image */}
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setOpenModal(false)}
                        className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-lg bg-[#f7f8fb] p-0.5"
                      >
                        <Image
                          src={item?.thumbnail}
                          alt={item.name}
                          width={80}
                          height={80}
                          unoptimized
                          className="h-full w-full object-contain rounded-md"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={() => setOpenModal(false)}
                          >
                            <h3 className="line-clamp-1 text-[16px] font-medium leading-5 text-[#202435] hover:text-[#29bdf2]">
                              {item.name}
                            </h3>
                          </Link>

                          {/* Remove */}
                          <button
                            aria-label="Remove product"
                            className="shrink-0 text-[#e31845] transition hover:scale-110 p-1"
                            onClick={() =>
                              dispatcher(deleteFromCart({ id: item._id }))
                            }
                          >
                            <LuTrash2 size={19} />
                          </button>
                        </div>

                        {/* Quantity + Subtotal */}
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex h-6 items-center rounded-full border border-[#e5e7ef]">
                            <button
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#71778a] hover:text-[#233A95]"
                              onClick={() =>
                                dispatcher(
                                  qtyChange({ id: item._id, flag: "dec" })
                                )
                              }
                            >
                              <LuMinus size={15} />
                            </button>

                            <span className="min-w-6 text-center text-[15px] font-medium">
                              {item.quantity}
                            </span>

                            <button
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#71778a] hover:text-[#233A95]"
                              onClick={() =>
                                dispatcher(
                                  qtyChange({ id: item._id, flag: "inc" })
                                )
                              }
                            >
                              <LuPlus size={15} />
                            </button>
                          </div>

                          <p className="text-[15px] font-semibold text-[#202435]">
                            ${(item.finalPrice * item.quantity).toFixed(2)}
                          </p>
                        </div>


                      </div>
                    </div>
                  ))
                )
                
                : 
                
                (
                  /* Empty Cart */
                  <div className="flex h-full flex-col items-center justify-center px-5 text-center">
                    <LuShoppingCart size={55} className="text-[#c5c9d3]" />

                    <h3 className="mt-4 text-[20px] font-semibold text-[#202435]">
                      Your Cart is Empty
                    </h3>

                    <p className="mt-2 text-[15px] text-[#8b90a1]">
                      Looks like you havenot added any products yet.
                    </p>

                    <Link
                      href="/shop"
                      onClick={() => setOpenModal(false)}
                      className="mt-5 rounded-full bg-[#233A95] px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-[#29bdf2]"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                )}
              </div>

              {/* Footer */}
              {cartItems?.length > 0 && (
                <div className="border-t border-[#e5e7ef] bg-white px-5 py-5 shadow-[0_-4px_15px_rgba(0,0,0,0.04)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-medium text-[#8b90a1]">
                      Subtotal
                    </span>

                    <span className="text-[18px] font-bold text-[#233A95]">
                      $
                      {cartItems
                        .reduce(
                          (total, item) =>
                            total + item.finalPrice * item.quantity,
                          0
                        )
                        .toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-1 text-[13px] text-[#8b90a1]">
                    Shipping and taxes calculated at checkout.
                  </p>

                  <div className='flex gap-4'>

                    <Link
                      href="/cart"
                      onClick={() => setOpenModal(false)}
                      className="mt-3 flex w-full items-center justify-center rounded-full bg-[#233A95] px-5 py-2 text-[15px] font-semibold text-white transition hover:bg-[#29bdf2]"
                    >
                      View Cart
                    </Link>

                    <Link
                      href="/checkout"
                      onClick={() => setOpenModal(false)}
                      className="mt-3 flex w-full items-center justify-center rounded-full border border-[#233A95] px-5 py-2 text-[15px] font-semibold text-[#233A95] transition hover:bg-[#f7f8fb]"
                    >
                      Checkout
                    </Link>


                  </div>


                </div>
              )}
            </div>
          </div>

        </div>,
        document.body

      )}
    </>
  )
}
