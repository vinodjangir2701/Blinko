
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Werther’s Original Caramel Hard Candies",
    image: "/images/products/product-1.jpg",
    discount: "26%",
    oldPrice: "$20.00",
    price: "$14.97",
    stock: true,
    rating: 5,
    reviews: 1,
    badge: "",
    button: "Add to cart",
  },
  {
    id: 2,
    name: "All Natural Italian-Style Chicken Meatballs",
    image: "/images/products/product-2.jpg",
    discount: "23%",
    oldPrice: "$9.35",
    price: "$7.25",
    stock: true,
    rating: 4,
    reviews: 1,
    badge: "RECOMMENDED",
    button: "Add to cart",
  },
  {
    id: 3,
    name: "Angie’s Boomchickapop Sweet & Salty Kettle...",
    image: "/images/products/product-3.jpg",
    discount: "",
    oldPrice: "",
    price: "$7.99",
    stock: true,
    rating: 4,
    reviews: 1,
    badge: "",
    button: "Select options",
  },
  {
    id: 4,
    name: "Field Roast Chao Cheese Creamy Original",
    image: "/images/products/product-4.jpg",
    discount: "19%",
    oldPrice: "$24.00",
    price: "$19.50",
    stock: false,
    rating: 5,
    reviews: 1,
    badge: "ORGANIC",
    button: "Read more",
  },
  {
    id: 5,
    name: "Premium Wireless Headphones",
    image: "/images/products/product-5.jpg",
    discount: "15%",
    oldPrice: "$59.00",
    price: "$49.99",
    stock: true,
    rating: 5,
    reviews: 8,
    badge: "",
    button: "Add to cart",
  },
  {
    id: 6,
    name: "Everyday Casual Sneakers",
    image: "/images/products/product-6.jpg",
    discount: "20%",
    oldPrice: "$50.00",
    price: "$39.99",
    stock: true,
    rating: 4,
    reviews: 12,
    badge: "",
    button: "Add to cart",
  },
];

export default function BestSellers() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProducts = 4;
  const maxIndex = Math.max(0, products.length - visibleProducts);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="mx-auto mt-10 w-full max-w-[1200px] px-4 sm:px-0">
      {/* Section Heading */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[24px] font-medium uppercase leading-tight text-[#202435]">
            Best Sellers
          </h2>
          <p className="mt-1 text-[16px] text-[#9b9eaa] sm:text-[18px]">
            Do not miss the current offers until the end of March.
          </p>
        </div>

        <Link
          href="/shop?sort=best-selling"
          className="hidden shrink-0 items-center gap-4 rounded-full border border-[#d9d9e9] px-7 py-3 text-[16px] text-[#9b9eaa] transition hover:border-[#29bdf2] hover:text-[#29bdf2] sm:flex"
        >
          View All
          <ArrowRight size={22} />
        </Link>
      </div>

      {/* Products Slider */}
      <div className="relative">
        <div className="overflow-hidden rounded-lg border border-[#e5e7ef]">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(calc(${activeIndex} * -25%))`,
            }}
          >
            {products.map((product) => (
              <article
                key={product.id}
                className="relative flex min-w-0 flex-[0_0_100%] flex-col border-r border-[#e5e7ef] bg-white p-5 sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
              >
                {/* Badges */}
                <div className="absolute left-7 top-7 z-10 flex flex-col items-start gap-1">
                  {product.discount && (
                    <span className="rounded-md bg-[#29bdf2] px-4 py-2 text-[16px] font-semibold text-white">
                      {product.discount}
                    </span>
                  )}

                  {product.badge === "RECOMMENDED" && (
                    <span className="rounded-md bg-[#777d91] px-4 py-2 text-[13px] font-semibold text-white">
                      RECOMMENDED
                    </span>
                  )}

                  {product.badge === "ORGANIC" && (
                    <span className="rounded-full bg-[#dff7e9] px-5 py-2 text-[14px] font-medium text-[#009b50]">
                      ORGANIC
                    </span>
                  )}
                </div>

                {/* Product Image */}
                <Link
                  href={`/product/${product.id}`}
                  className="flex h-[220px] items-center justify-center px-3 pt-5"
                >
                  <img
                    src={null}
                    alt={product.name}
                    className="h-full w-full object-contain p-3 transition duration-300 hover:scale-105"
                  />
                </Link>

                {/* Product Information */}
                <div className="flex flex-1 flex-col pt-4">
                  <Link
                    href={`/product/${product.id}`}
                    className="line-clamp-2 min-h-[48px] text-[17px] font-medium leading-6 text-[#303446] hover:text-[#29bdf2]"
                  >
                    {product.name}
                  </Link>

                  <p
                    className={`mt-3 text-[14px] font-medium ${
                      product.stock ? "text-[#00a849]" : "text-[#ed174b]"
                    }`}
                  >
                    {product.stock ? "IN STOCK" : "OUT OF STOCK"}
                  </p>

                  {/* Rating */}
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={18}
                          fill={star <= product.rating ? "#ffbf00" : "#d9dbe5"}
                          strokeWidth={0}
                          className={
                            star <= product.rating
                              ? "text-[#ffbf00]"
                              : "text-[#d9dbe5]"
                          }
                        />
                      ))}
                    </div>

                    <span className="text-[14px] text-[#7b8091]">
                      {product.reviews}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-5 flex min-h-[28px] items-center gap-3">
                    {product.oldPrice && (
                      <span className="text-[16px] font-medium text-[#c5c7d4] line-through">
                        {product.oldPrice}
                      </span>
                    )}

                    <span className="text-[20px] font-medium text-[#e31845]">
                      {product.price}
                    </span>
                  </div>

                  {/* Button */}
                  <Link
                    href={
                      product.stock
                        ? product.button === "Select options"
                          ? `/product/${product.id}`
                          : `/cart?add=${product.id}`
                        : `/product/${product.id}`
                    }
                    className="mt-7 flex h-[54px] items-center justify-center rounded-full border border-[#29bdf2] px-3 text-[17px] font-medium text-[#29bdf2] transition hover:bg-[#29bdf2] hover:text-white"
                  >
                    {product.stock ? product.button : "Read more"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous products"
          className="absolute -left-5 top-1/2 z-20 flex h-[62px] w-[62px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7ef] bg-white text-[#202435] shadow-sm transition hover:text-[#29bdf2]"
        >
          <ChevronLeft size={25} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next products"
          className="absolute -right-5 top-1/2 z-20 flex h-[62px] w-[62px] -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7ef] bg-white text-[#202435] shadow-sm transition hover:text-[#29bdf2]"
        >
          <ChevronRight size={25} />
        </button>
      </div>

      <Link
        href="/shop?sort=best-selling"
        className="mt-5 flex w-full items-center justify-center gap-3 rounded-full border border-[#d9d9e9] px-5 py-3 text-[#29bdf2] sm:hidden"
      >
        View All <ArrowRight size={20} />
      </Link>
    </section>
  );
}
