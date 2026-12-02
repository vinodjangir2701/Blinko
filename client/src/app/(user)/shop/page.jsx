"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Grid2X2,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from "lucide-react";
import ProductCard from "@/app/components/users/ProductCard";
import ShopFilter from "@/app/components/users/ShopFilter"; // apna filter component yahan import karo
import { getProduct } from "@/api/apicall";

export default function Shop() {

  const [products, setProducts] = useState([]);
  const [layout, setLayout] = useState(4);
  const [meta, setMeta] = useState({});

  // fetch all products
  useEffect(() => {
    const fetchProduct = async () => {
      const { products, meta } = await getProduct({ limit: "all" });
      setProducts(products);
      setMeta(meta);
    };
    fetchProduct();
  }, []);


  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 pb-12">

      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 mt-4 not-first-of-type:py-4 text-[12px] uppercase text-[#8b90a1]">
        <Link href="/" className="text-[#202435] hover:text-[#29bdf2]">
          Home
        </Link>
        <ChevronRight size={13} />
        <span>Shop</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">

        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <ShopFilter />
        </aside>

        {/* Product area */}
        <div className="min-w-0">

          {/* Shop banner */}
          <div className="relative mb-5 flex min-h-[205px] bg-[url('/shopbanner.jpg')] bg-cover bg-center items-center overflow-hidden rounded-md bg-[#edf1f4] px-6 py-8 sm:px-12">
            <div className="relative z-10 max-w-[440px] ">
              <p className="text-sm text-white">Discover our collection</p>
              <h1 className="mt-2 text-2xl font-semibold leading-tight text-[#202435] sm:text-3xl">
                Find everything you need in one place
              </h1>
              <p className="mt-3 text-sm text-[#000]">
                Explore amazing products and everyday deals.
              </p>
            </div>
          </div>

          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-md bg-[#f7f8fb] px-4 py-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-2 text-sm lg:hidden"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>

              {
                [1, 2, 3, 4].map((column) => {
                  const Icon = [List, Grid2X2, LayoutGrid, Grid2X2][column - 1];
                  return (
                    <button
                      key={column}
                      type="button"
                      aria-label={`Show ${column} column layout`}
                      onClick={() => setLayout(column)}
                      className="hidden text-[#c2c5d2] hover:text-[#202435] sm:block">
                      <Icon size={19} />
                    </button>
                  )
                })
              }
               
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-[13px]">
                <span className="hidden text-[#71778a] sm:inline">Sort by</span>
                <select
                  defaultValue="latest"
                  className="max-w-[145px] cursor-pointer bg-transparent outline-none"
                >
                  <option value="latest">Latest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </label>

              <div className="h-6 border-l border-[#e5e7ef]" />

              <label className="flex items-center gap-2 text-[13px] text-[#71778a]">
                Show
                <select
                  defaultValue="12"
                  className="cursor-pointer bg-transparent text-[#202435] outline-none"
                >
                  <option value="8">8</option>
                  <option value="12">12</option>
                  <option value="16">16</option>
                  <option value="24">24</option>
                </select>
              </label>
            </div>
          </div>

          {/* Products */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2"
            style={{ gridTemplateColumns: `repeat(${layout}, minmax(0, 1fr))` }}
          >
            {
            products.map((product) => (
              <ProductCard key={product._id} product={product} meta={meta} />
            ))
            }
          </div>

          {/* Pagination (static) */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7ef] disabled:opacity-40"
              >
                <ChevronRight size={18} className="rotate-180" />
              </button>

              <button
                type="button"
                className="h-10 min-w-10 rounded-full border border-[#29bdf2] bg-[#29bdf2] px-3 text-sm text-white"
              >
                1
              </button>
              {[2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className="h-10 min-w-10 rounded-full border border-[#e5e7ef] px-3 text-sm hover:border-[#29bdf2]"
                >
                  {n}
                </button>
              ))}

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7ef] disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}