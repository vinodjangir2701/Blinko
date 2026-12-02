
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
 

const dummyProducts = [
  {
    _id: "1",
    name: "All Natural Italian-Style Chicken Meatballs",
    slug: "italian-chicken-meatballs",
    image: "/images/products/product-2.jpg",
    originalPrice: 9.35,
    finalPrice: 7.25,
    discountPercentage: 23,
    rating: 4,
    reviews: 1,
    stock: true,
    isRecommended: true,
    isOrganic: false,
  },
  {
    _id: "2",
    name: "Angie's Boomchickapop Sweet & Salty Kettle Corn",
    slug: "boomchickapop-kettle-corn",
    image: "/images/products/product-3.jpg",
    originalPrice: 7.99,
    finalPrice: 7.99,
    discountPercentage: 0,
    rating: 4,
    reviews: 1,
    stock: true,
    isRecommended: false,
    isOrganic: false,
  },
  {
    _id: "3",
    name: "Field Roast Chao Cheese Creamy Original",
    slug: "field-roast-chao-cheese",
    image: "/images/products/product-4.jpg",
    originalPrice: 24,
    finalPrice: 19.5,
    discountPercentage: 19,
    rating: 5,
    reviews: 1,
    stock: false,
    isRecommended: false,
    isOrganic: true,
  },
  {
    _id: "4",
    name: "Foster Farms Takeout Crispy Classic Buffalo Wings",
    slug: "foster-farms-buffalo-wings",
    image: "/images/products/product-5.jpg",
    originalPrice: 49.99,
    finalPrice: 7.25,
    discountPercentage: 15,
    rating: 4,
    reviews: 1,
    stock: true,
    isRecommended: false,
    isOrganic: false,
  },
  {
    _id: "5",
    name: "Blue Diamond Lightly Salted Almonds",
    slug: "blue-diamond-almonds",
    image: "/images/products/product-6.jpg",
    originalPrice: 12.5,
    finalPrice: 9.99,
    discountPercentage: 20,
    rating: 5,
    reviews: 5,
    stock: true,
    isRecommended: false,
    isOrganic: true,
  },
  {
    _id: "6",
    name: "Fresh Organic Blueberries",
    slug: "organic-blueberries",
    image: "/images/products/product-7.jpg",
    originalPrice: 8.5,
    finalPrice: 7.48,
    discountPercentage: 12,
    rating: 4,
    reviews: 1,
    stock: true,
    isRecommended: false,
    isOrganic: false,
  },
  {
    _id: "7",
    name: "Fresh Green Broccoli",
    slug: "fresh-green-broccoli",
    image: "/images/products/product-8.jpg",
    originalPrice: 5.99,
    finalPrice: 4.25,
    discountPercentage: 29,
    rating: 5,
    reviews: 7,
    stock: true,
    isRecommended: false,
    isOrganic: true,
  },
  {
    _id: "8",
    name: "Chobani Complete Greek Yogurt",
    slug: "chobani-complete-yogurt",
    image: "/images/products/product-9.jpg",
    originalPrice: 6.5,
    finalPrice: 5.25,
    discountPercentage: 19,
    rating: 4,
    reviews: 1,
    stock: true,
    isRecommended: true,
    isOrganic: false,
  },
];

export default function NewProducts() {
  const [showAll, setShowAll] = useState(false);

  const displayedProducts = showAll
    ? dummyProducts
    : dummyProducts.slice(0, 8);

  return (
    <section className="mx-auto mt-12 w-full max-w-[1200px] px-4 sm:px-0">
      {/* Section heading */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-[24px] font-medium uppercase leading-tight text-[#202435]">
            New Products
          </h2>

          <p className="mt-1 text-[16px] text-[#9b9eaa] sm:text-[18px]">
            New products with updated stocks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="flex shrink-0 items-center gap-4 rounded-full border border-[#d9d9e9] px-6 py-3 text-[16px] text-[#9b9eaa] transition hover:border-[#29bdf2] hover:text-[#29bdf2]"
        >
          {showAll ? "Show Less" : "View All"}
          <ArrowRight size={22} />
        </button>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {displayedProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
