
"use client";

import { useState } from "react";
import { X, Pencil, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

 

export default function ColorProductsModal({ color, productIds }) {
  const [showModal, setShowModal] = useState(false);



  return (
    <>
      {/* View Button */}
      <button
        onClick={() => setShowModal(true)}
        className="inline-flex items-center gap-2 
        text-sm font-semibold underline text-blue-600
        transition hover:bg-blue-100"
      >
        View
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center
          bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="products-modal-title"
            className="flex max-h-[90vh] w-full max-w-6xl flex-col
            overflow-hidden rounded-2xl border border-slate-200
            bg-white shadow-2xl"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-3
              border-b border-slate-200 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`h-10 w-10 shrink-0 rounded-xl`}
                  style={{ backgroundColor: color.colorCode }}
                />

                <div>
                  <h2
                    id="products-modal-title"
                    className="text-lg font-semibold text-slate-800"
                  >
                    {color.name} Color Products
                  </h2>

                  <p className=" text-sm text-slate-500">
                    {productIds.length} products linked to this color
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-500
                transition hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            {/* Product Grid */}
            <div className="overflow-y-auto p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {productIds.map((product) => (
                  <div
                    key={product._id}
                    className="flex min-w-0 items-center gap-4
                    rounded-xl border border-slate-200 bg-white p-3
                    transition hover:border-blue-200 hover:shadow-md"
                  >
                    {/* Product Thumbnail */}
                    <div
                      className="h-20 w-20 shrink-0 overflow-hidden
                      rounded-lg bg-slate-50"
                    >
                      <Image
                        src={`${process.env.NEXT_PUBLIC_BASE_API_URL}product/${product.thumbnail}`}
                        alt={product.name}
                        className="h-full w-full object-cover"
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </div>

                    {/* Product Name + Edit */}
                    <div className="min-w-0 flex-1">
                      <h3
                        className="line-clamp-2 text-sm font-medium
                        leading-5 text-slate-800"
                        title={product.name}
                      >
                        {product.name}
                      </h3>

                      <Link href={`/admin/product/edit/${product._id}`}
                        className="mt-3 inline-flex items-center gap-1.5
                        rounded-lg border border-slate-200 px-3 py-1.5
                        text-xs font-medium text-slate-600
                        transition hover:border-blue-200
                        hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={13} />
                        Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div
              className="flex flex-wrap items-center justify-between
              gap-3 border-t border-slate-200 bg-slate-50/70
              px-4 py-4 sm:px-6"
            >
              <p className="text-sm text-slate-500">
                Showing 1–{productIds.length} of {productIds.length} products
              </p>

              <div className="flex items-center gap-2">
                <button
                  disabled
                  aria-label="Previous page"
                  className="rounded-lg border border-slate-200 bg-white
                  p-2 text-slate-400 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} />
                </button>

                <span
                  className="flex h-9 min-w-9 items-center justify-center
                  rounded-lg bg-blue-600 px-3 text-sm font-medium text-white"
                >
                  1
                </span>

                <button
                  disabled
                  aria-label="Next page"
                  className="rounded-lg border border-slate-200 bg-white
                  p-2 text-slate-400 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
