'use client';
import { ScanEye, X, Tag, Palette, Layers, BadgeCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ProductViewModalStatic({ product, imageBaseUrl }) {

  // const router = useRouter();
  // router.refresh();
  const [openModal, setOpenModal] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const previewImages = [product?.thumbnail, ...product?.images];
  const mainImage = imageBaseUrl + previewImages[activeImg];


  return (
    <>
      <button onClick={() => setOpenModal(true)} className="pr-4 pt-1 cursor-pointer text-gray-500 hover:text-red-500 transition-colors">
        <ScanEye size={22} strokeWidth={2} />
      </button>

      {openModal &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setOpenModal(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Product details"
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3 sm:px-6 sm:py-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Product Details </h2>
                </div>
                <button
                  onClick={() => setOpenModal(false)}
                  aria-label="Close"
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Content (scrollable) */}
              <div className="flex-1 overflow-y-auto [scrollbar-width:thin]">
                <div className="flex flex-col gap-5 p-4 sm:gap-6 sm:p-6 md:flex-row">
                  {/* Left: Gallery */}
                  <div className="md:w-5/12 w-full">

                    <div className="relative rounded-2xl border border-gray-200 bg-gray-50 p-4">
                      <span className="absolute top-3 left-3 z-10 rounded-full bg-green-600 px-2.5 py-1 text-xs font-semibold text-white">
                        20% OFF
                      </span>
                      <Image
                        src={mainImage}
                        width={400}
                        height={300}
                        alt="Product"
                        unoptimized
                        className="w-full h-72 object-contain"
                      />
                    </div>

                    <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                      {previewImages.length > 1 && (
                        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                          {previewImages.map((img, i) => (
                            <button
                              key={i}
                              onClick={() => setActiveImg(i)}
                              className={`shrink-0 rounded-lg border-2 p-1 bg-white transition-all ${i === activeImg ? 'border-[color:var(--prime-color)]' : 'border-gray-200 hover:border-gray-400'
                                }`}
                            >
                              <Image
                                src={`${imageBaseUrl}${img}`}
                                width={64}
                                height={64}
                                alt={`thumbnail ${i + 1}`}
                                unoptimized
                                className="w-14 h-14 object-contain"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Details */}
                  <div className="flex flex-col flex-1 gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xl font-semibold text-gray-900 leading-tight">
                          {product?.name}
                        </h3>
                        <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          <BadgeCheck size={18} /> In Stock
                        </span>
                      </div>
                      <p className="mt-1 text-md text-gray-400">
                        Slug: <span className="text-gray-500 pl-1 italic">{product.slug}</span>
                      </p>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-3">
                      <span className="text-xl font-bold text-gray-900">${product.finalPrice}</span>
                      <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                    </div>

                    {/* Meta info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InfoCard icon={<Layers size={16} />} label="Category" value={product.categoryIds?.map((c) => c.name).join(', ')} />
                      <InfoCard icon={<Tag size={16} />} label="Brand" value={product?.brandId?.name} />
                    </div>



                    {/* Colors */}
                    <div className='my-6'>
                      <p className="flex items-center gap-1.5 text-sm text-gray-500 mb-2">
                        <Palette size={16} /> Colors
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.colorIds.map((color) => (
                          <span
                            key={color._id}
                            className={`rounded-full border border-gray-200 px-3 py-1 text-md font-medium flex items-center gap-2`}
                          >
                            <span className='w-4 h-4 inline-block rounded-full'
                              style={{ backgroundColor: color?.colorCode }}
                            ></span>
                            {color.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Short Description</p>
                      <p className="text-md leading-relaxed border border-gray-100 p-4 rounded-lg  ">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">Long Description</p>
                      <div className="text-md leading-relaxed border border-gray-100 p-4 rounded-lg ">
                        <div dangerouslySetInnerHTML={{ __html: product?.longDescription, }}>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t border-gray-100 bg-white px-4 py-3 sm:px-6 sm:py-4">
                <button
                  onClick={() => setOpenModal(false)}
                  className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <Link href={`/admin/product/edit/${product._id}`}>
                  <button className="rounded-lg bg-[color:var(--prime-color)] px-5 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
                    Edit
                  </button>
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-gray-200  px-4 py-3">
      <p className="flex items-center gap-1.5 text-sm text-gray-500 mb-2">
        {icon} {label}
      </p>
      <p className="text-md font-medium">{value}-</p>
    </div>
  );
}