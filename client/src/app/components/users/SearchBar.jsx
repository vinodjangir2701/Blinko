
"use client";

import { getProduct } from "@/api/apicall";
import { Search, X, ArrowRight, Loader2, PackageSearch } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

export default function SearchBar() {

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [meta, setMeta] = useState({});



  const router = useRouter();
  const searchRef = useRef(null);

  const placeholders = [
    "Products",
    "Electronics",
    "Fashion",
    "Accessories",
  ];

  // Animated Placeholder
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Live Product Search
  useEffect(() => {
    const value = search.trim();

    // if (!value) {

    //    setProducts([]);
    //   setLoading(false);
    //   return;
    // }

    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const response = await getProduct({
          search: value,
          limit: 5,
          status: true,
        });

        setMeta(response?.meta);
        setProducts(response?.products || []);
        setIsOpen(true);
      } catch (error) {
        console.error("Search error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Close Dropdown On Outside Click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setProducts([]);
        setIsOpen(false);
        router.refresh();
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Submit Search
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setIsOpen(false);
    router.push(`/shop?search=${encodeURIComponent(search.trim())}`);
    setSearch("");
  };

  // Clear Search
  const handleClear = () => {
    setSearch("");
    setProducts([]);
    setIsOpen(false);
  };

  // Product Click
  const handleProductClick = (slug) => {
    setIsOpen(false);
    router.push(`/product/${slug}`);
    setSearch("");
  };



  return (

    <div
      ref={searchRef}
      className="relative z-[100] order-3 min-w-[200px] flex-1 lg:order-none ">


      {/* Dark Background Overlay */}
      {isOpen && search.trim() && (
        <div
          className="fixed inset-0 z-[90] bg-black/80"
          onClick={() => setIsOpen(false)}
        />
      )}


      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        role="search"
        className="flex relative h-[74px] z-[100] w-full items-center rounded-[9px] border-2 border-[#e4e6f0]
        bg-[#ffffff] px-4 transition-all focus-within:border-sky-200 focus-within:bg-white focus-within:outline-4 focus-within:outline-sky-100/50"
      >

        <div className="relative h-full min-w-0 flex-1">

          {/* Custom Placeholder */}
          {!search && (
            <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden gap-1">

              <span className="text-[18px] text-[#374151]">
                Search for
              </span>

              <span
                key={placeholderIndex}
                className="animate-in fade-in slide-in-from-bottom-2 duration-200 text-[18px] text-[#374151] font-semibold"
              >
                {placeholders[placeholderIndex]}
              </span>

            </div>
          )}

          <input
            type="text"
            name="search"
            value={search}
            onFocus={() => { if (search.trim()) setIsOpen(true); }}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsOpen(true);
            }}
            aria-label="Search products"
            autoComplete="off"
            className="relative z-10 h-full w-full bg-transparent text-[18px] outline-none"
          />

        </div>


        {
          search
          && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="ml-2 text-gray-400 hover:text-gray-700"
            >
              <X size={20} />
            </button>
          )
        }

        <button type="submit" aria-label="Search" className="ml-3 shrink-0">
          <Search size={26} strokeWidth={1.8} className="text-[#34445c]" />
        </button>
      </form>

      {/* Search Dropdown */}
      {
        isOpen && search.trim() &&
        (

          <div className={`absolute left-0 top-full z-[100] mt-2 w-full overflow-hidden rounded-lg border ${isOpen ? "slide duration-300" : "h-0"}  border-gray-100 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.12)] animate-in fade-in slide-in-from-top-2 duration-200`}>

            {/* Dropdown Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2">
              <span className="text-[14px] font-semibold text-gray-500">
                SEARCH RESULTS
              </span>

              {true && (
                <Loader2 size={17} className="animate-spin text-[#29bdf2]" />
              )}
            </div>

            {/* Loading */}
            {loading && products.length === 0 && (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
                <Loader2 size={19} className="animate-spin" />
                Searching products...
              </div>
            )}

            {/* Product List */}
            {!loading && products.length > 0 && (
              <div className="max-h-[380px] overflow-y-auto">

                {products.map((product) => (
                  <button
                    key={product._id}
                    type="button"
                    onClick={() => handleProductClick(product.slug)}
                    className="flex w-full items-center gap-4 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-[#f5fbff]"
                  >
                    {/* Image Placeholder */}
                    <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-lg bg-[#f3f4f7]">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_BASE_API_URL}product/${product?.thumbnail}`}
                        alt={product.name}
                        width={100}
                        height={100}
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium text-[#202435]">
                        {product.name}
                      </p>

                      <p className="mt-1 text-[14px] font-semibold text-[#233A95]">
                        ₹{product.finalPrice}
                      </p>
                    </div>

                    <ArrowRight
                      size={18}
                      rotate={45}
                      className="shrink-0 text-gray-400 rotate-[-45deg]"
                    />
                  </button>
                ))}

              </div>
            )}

            {/* No Results */}
            {!loading && products.length === 0 && (
              <div className="px-4 py-10 text-center">
                <PackageSearch
                  size={35}
                  className="mx-auto mb-3 text-gray-300"
                />

                <p className="font-medium text-gray-700">
                  No products found
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Try searching with another keyword.
                </p>
              </div>
            )}


          </div>
        )
      }

    </div>
  );
}
