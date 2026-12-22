
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  ChevronRight,
  Grid2X2,
  LayoutGrid,
  List,
  SlidersHorizontal,
  ChevronDown,
  X,
  Loader2,
  Search,
} from "lucide-react";

import ProductCard from "@/app/components/users/ProductCard";
import ShopFilter from "@/app/components/users/ShopFilter";

import {
  getProduct,
  getCategory,
  getBrand,
  getColor,
} from "@/api/apicall";
import Spinner from "@/app/components/users/Spinner";
import { useSearchParams } from "next/navigation";

// Initial filter state
const emptyFilters = {
  categories: [],
  brands: [],
  colors: [],
  minPrice: "",
  maxPrice: "",
  availability: "",
};

export default function Shop() {

  // Product data
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [colors, setColors] = useState([]);
  const [meta, setMeta] = useState({});

  // Loading and error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Layout
  const [layout, setLayout] = useState(4);

  // Mobile filter bottom sheet
  const [filterOpen, setFilterOpen] = useState(false);

  // Shared filter state
  const [filters, setFilters] = useState(emptyFilters);

  // Sorting and show count
  const [sortBy, setSortBy] = useState("latest");
  const [showCount, setShowCount] = useState(12);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch all data
  useEffect(() => {
    let isMounted = true;

    const fetchShopData = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          productResponse,
          categoryResponse,
          brandResponse,
          colorResponse,
        ] = await Promise.all([
          getProduct({ limit: "all" }),
          getCategory({ limit: "all" }),
          getBrand({ limit: "all" }),
          getColor({ limit: "all" }),
        ]);

        if (!isMounted) return;

        setProducts(productResponse?.products || []);
        setMeta(productResponse?.meta || {});

        setCategories(categoryResponse?.categories || []);
        setBrands(brandResponse?.brands || []);
        setColors(colorResponse?.colors || []);

      } catch (err) {
        console.error("Shop data fetching error:", err);

        if (isMounted) {
          setError("Unable to load shop data. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchShopData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Lock background scrolling and handle Escape / desktop resize
  useEffect(() => {
    if (!filterOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setFilterOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const onResize = () => {
      if (mediaQuery.matches) {
        setFilterOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onResize);
    };
  }, [filterOpen]);

  // Reset pagination when filters, sorting or page size changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [filters, sortBy, showCount]);

  // Get IDs from category / brand relationships
  const getRelationIds = (value) => {
    if (!value) return [];

    const values = Array.isArray(value) ? value : [value];

    return values
      .map((item) => {
        if (typeof item === "object") {
          return String(item?._id || item?.id || "");
        }

        return String(item);
      })
      .filter(Boolean);
  };

  // Get names from product relationships
  const getRelationNames = (value) => {
    if (!value) return [];

    const values = Array.isArray(value) ? value : [value];

    return values
      .map((item) => {
        if (typeof item === "object") {
          return String(item?.name || "").toLowerCase();
        }

        return "";
      })
      .filter(Boolean);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category
    if (filters.categories.length > 0) {
      result = result.filter((product) => {
        const productCategories = getRelationIds(
          product.category || product.categories
        );

        return filters.categories.some((id) =>
          productCategories.includes(String(id))
        );
      });
    }

    // Brand
    if (filters.brands.length > 0) {
      result = result.filter((product) => {
        const productBrands = getRelationIds(
          product.brand || product.brands
        );

        return filters.brands.some((id) =>
          productBrands.includes(String(id))
        );
      });
    }

    // Color
    if (filters.colors.length > 0) {
      result = result.filter((product) => {
        const productColors = getRelationNames(
          product.color || product.colors
        );

        return filters.colors.some((color) =>
          productColors.includes(String(color).toLowerCase())
        );
      });
    }

    // Minimum price
    if (filters.minPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.finalPrice) >= Number(filters.minPrice)
      );
    }

    // Maximum price
    if (filters.maxPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.finalPrice) <= Number(filters.maxPrice)
      );
    }

    // Availability
    if (filters.availability === "in-stock") {
      result = result.filter((product) => product.status === true);
    }

    if (filters.availability === "out-of-stock") {
      result = result.filter((product) => product.status === false);
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) =>
            Number(a.finalPrice) - Number(b.finalPrice)
        );
        break;

      case "price-high":
        result.sort(
          (a, b) =>
            Number(b.finalPrice) - Number(a.finalPrice)
        );
        break;

      case "discount":
        result.sort(
          (a, b) =>
            Number(b.discountPercentage || 0) -
            Number(a.discountPercentage || 0)
        );
        break;

      case "latest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        );
        break;
    }

    return result;
  }, [products, filters, sortBy]);

  // Pagination calculations
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / showCount);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * showCount;

    return filteredProducts.slice(
      startIndex,
      startIndex + showCount
    );
  }, [filteredProducts, currentPage, showCount]);

  const startProduct =
    totalProducts === 0 ? 0 : (currentPage - 1) * showCount + 1;

  const endProduct = Math.min(
    currentPage * showCount,
    totalProducts
  );

  // Clear filters
  const clearAllFilters = () => {
    setFilters({ ...emptyFilters });
  };

  // Remove individual active filter
  const removeFilter = (key, value) => {
    if (
      ["categories", "brands", "colors"].includes(key)
    ) {
      setFilters((previous) => ({
        ...previous,
        [key]: previous[key].filter(
          (item) => String(item) !== String(value)
        ),
      }));
    } else {
      setFilters((previous) => ({
        ...previous,
        [key]: "",
      }));
    }
  };

  // Active filter chips
  const activeFilters = [
    ...filters.categories.map((id) => ({
      key: "categories",
      value: id,
      label:
        categories.find(
          (item) => String(item._id) === String(id)
        )?.name || id,
    })),

    ...filters.brands.map((id) => ({
      key: "brands",
      value: id,
      label:
        brands.find(
          (item) => String(item._id) === String(id)
        )?.name || id,
    })),

    ...filters.colors.map((color) => ({
      key: "colors",
      value: color,
      label: color,
    })),

    ...(filters.minPrice !== ""
      ? [{
        key: "minPrice",
        value: filters.minPrice,
        label: `Min: ₹${filters.minPrice}`,
      }]
      : []),

    ...(filters.maxPrice !== ""
      ? [{
        key: "maxPrice",
        value: filters.maxPrice,
        label: `Max: ₹${filters.maxPrice}`,
      }]
      : []),

    ...(filters.availability
      ? [{
        key: "availability",
        value: filters.availability,
        label:
          filters.availability === "in-stock"
            ? "In Stock"
            : "Out of Stock",
      }]
      : []),
  ];

  // Common props for desktop and mobile ShopFilter
  const filterProps = {
    categories,
    brands,
    colors,
    filters,
    onFilterChange: setFilters,
    onClear: clearAllFilters,
  };

  // Pagination buttons
  const paginationNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      Math.abs(i - currentPage) <= 1
    ) {
      paginationNumbers.push(i);
    } else if (
      paginationNumbers[paginationNumbers.length - 1] !== "..."
    ) {
      paginationNumbers.push("...");
    }
  }

  // Responsive grid classes
  const gridClasses = {
    1: "grid-cols-2 sm:grid-cols-1",
    2: "grid-cols-2 sm:grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  };



  const searchParams = useSearchParams();
  const searchdata = searchParams.get('search')


  useEffect(() => {
    const fetchSearchProduct = async () => {
      const response = await getProduct({
        search: searchdata,
        status: true,
      });
      setProducts(response?.products || []);
    }
 
    fetchSearchProduct();

  }, [searchdata]);



  return (
    <main className="mx-auto w-full max-w-[1400px] px-3 pb-10 sm:px-4 sm:pb-12">

      {/* Breadcrumb */}
      <div className="mb-3 sm:mb-6 mt-4 flex items-center gap-2 py-2 text-[14px] uppercase text-[#8b90a1] ">
        <Link
          href="/"
          className="text-[#202435] hover:text-[#29bdf2]"
        >
          Home
        </Link>

        <ChevronRight size={13} />

        <span>Shop</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ShopFilter {...filterProps} />
          </div>
        </aside>

        {/* Product Area */}
        <div className="min-w-0">

          {/* Shop Banner */}
          <div className="hidden relative mb-5 sm:flex min-h-[160px] items-center overflow-hidden rounded-md bg-[#edf1f4] bg-[url('/shopbanner.jpg')] bg-cover bg-center px-5 py-6 sm:min-h-[180px] sm:px-8 sm:py-7 lg:min-h-[205px] lg:px-12 lg:py-8">

            <div className="relative z-10 max-w-[440px]">
              <p className="text-xs text-white sm:text-sm">
                Discover our collection
              </p>

              <h1 className="mt-2 text-xl font-semibold leading-tight text-[#202435] sm:text-2xl lg:text-3xl">
                Find everything you need in one place
              </h1>

              <p className="mt-3 text-xs text-black sm:text-sm">
                Explore amazing products and everyday deals.
              </p>
            </div>
          </div>

          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-md bg-[#f7f8fb] px-3 py-3 sm:gap-4 sm:px-4 sm:py-4">

            {/* Left Controls */}
            <div className="flex items-center gap-3">

              {/* Mobile Filter Button */}
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="flex items-center gap-2 text-sm font-medium text-[#202435] lg:hidden"
              >
                <SlidersHorizontal size={18} />
                Filters

                {activeFilters.length > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#29bdf2] px-1 text-[10px] text-white">
                    {activeFilters.length}
                  </span>
                )}
              </button>

              {/* Desktop Grid Layout */}
              {[1, 2, 3, 4].map((column) => {
                const Icon = [
                  List,
                  Grid2X2,
                  LayoutGrid,
                  Grid2X2,
                ][column - 1];

                return (
                  <button
                    key={column}
                    type="button"
                    aria-label={`Show ${column} column layout`}
                    onClick={() => setLayout(column)}
                    className={`hidden transition sm:block ${column === layout
                        ? "text-[#202435]"
                        : "text-[#c2c5d2] hover:text-[#202435]"
                      }`}
                  >
                    <Icon size={20} />
                  </button>
                );
              })}
            </div>

            {/* Sort and Show */}
            <div className="flex items-center gap-2 sm:gap-3">

              {/* Sort */}
              <label className="flex items-center gap-2 text-[12px] text-[#71778a] sm:text-sm">
                <span className="hidden sm:inline">
                  Sort by
                </span>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="max-w-[195px] cursor-pointer appearance-none rounded-lg border border-[#e5e7ef] bg-white py-2 pl-2.5 pr-7 text-xs font-medium text-[#202435] outline-none transition hover:border-[#29bdf2] focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/20 sm:max-w-[210px] sm:pl-3 sm:pr-8 sm:text-sm"
                  >
                    <option value="latest">Latest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="discount">Biggest Discount</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b90a1]"
                  />
                </div>
              </label>

              {/* Show Count */}
              <label className="hidden items-center gap-2 text-sm text-[#71778a] sm:flex">
                Show

                <div className="relative">
                  <select
                    value={showCount}
                    onChange={(e) =>
                      setShowCount(Number(e.target.value))
                    }
                    className="cursor-pointer appearance-none rounded-lg border border-[#e5e7ef] bg-white py-2 pl-3 pr-8 text-sm font-medium text-[#202435] outline-none transition hover:border-[#29bdf2] focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/20"
                  >
                    {[8, 12, 16, 24].map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b90a1]"
                  />
                </div>
              </label>
            </div>
          </div>

          {/* Product Count */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs text-[#8b90a1] sm:text-sm">
              Showing{" "}
              <span className="font-medium text-[#202435]">
                {startProduct}-{endProduct}
              </span>{" "}
              of{" "}
              <span className="font-medium text-[#202435]">
                {totalProducts}
              </span>{" "}
              products
            </p>

            {/* Mobile Show Count */}
            <label className="flex items-center gap-1.5 text-xs text-[#71778a] sm:hidden">
              Show

              <select
                value={showCount}
                onChange={(e) =>
                  setShowCount(Number(e.target.value))
                }
                className="bg-transparent font-medium text-[#202435] outline-none"
              >
                {[8, 12, 16, 24].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Active Filter Chips */}
          {activeFilters.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">

              {activeFilters.map((item, index) => (
                <span
                  key={`${item.key}-${item.value}-${index}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e7ef] bg-white px-3 py-1.5 text-xs text-[#555b6e]"
                >
                  {item.label}

                  <button
                    type="button"
                    onClick={() =>
                      removeFilter(item.key, item.value)
                    }
                    aria-label={`Remove ${item.label}`}
                    className="text-[#8b90a1] hover:text-[#e31845]"
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}

              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-medium text-[#e31845] hover:underline"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Products */}
          {

            loading ?

              (
                <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
                  <Loader2
                    size={30}
                    className="animate-spin text-[#29bdf2]"
                  />

                  <p className="text-sm text-[#8b90a1]">
                    Loading products...
                  </p>
                </div>
              )

              : error ?

                (
                  <div className="flex min-h-[250px] flex-col items-center justify-center rounded-lg border border-[#e5e7ef] p-5 text-center">
                    <p className="text-sm text-[#e31845]">
                      {error}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                      className="mt-4 rounded-lg bg-[#29bdf2] px-5 py-2.5 text-sm font-medium text-white"
                    >
                      Try Again
                    </button>
                  </div>
                ) :

                paginatedProducts.length > 0 ?

                  (
                    <div className={`grid ${gridClasses[layout] || gridClasses[4]}`}>
                      {paginatedProducts.map((product) => (
                        <ProductCard
                          key={product._id}
                          product={product}
                          meta={meta}
                        />

                      ))}
                    </div>
                  )

                  :

                  (
                    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-lg border border-dashed border-[#e5e7ef] px-5 py-10 text-center">

                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f7f8fb]">
                        <Search size={28} className="text-[#8b90a1]" />
                      </div>

                      <h3 className="text-lg font-semibold text-[#202435]">
                        No products found
                      </h3>

                      <p className="mt-2 max-w-[300px] text-sm text-[#8b90a1]">
                        Try changing your filters or search with different options.
                      </p>

                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="mt-5 rounded-lg bg-[#29bdf2] px-5 py-2.5 text-sm font-medium text-white"
                      >
                        Clear All Filters
                      </button>
                    </div>
                  )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-between">

              <p className="hidden text-xs text-[#8b90a1] sm:block">
                Page {currentPage} of {totalPages}
              </p>

              <div className="flex items-center gap-1.5">

                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7ef] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight
                    size={17}
                    className="rotate-180"
                  />
                </button>

                {paginationNumbers.map((page, index) => (
                  page === "..." ? (
                    <span
                      key={`dots-${index}`}
                      className="px-1 text-sm text-[#8b90a1]"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`h-9 min-w-9 rounded-full border px-2 text-xs transition sm:text-sm ${currentPage === page
                          ? "border-[#29bdf2] bg-[#29bdf2] text-white"
                          : "border-[#e5e7ef] text-[#202435] hover:border-[#29bdf2]"
                        }`}
                    >
                      {page}
                    </button>
                  )
                ))}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(totalPages, prev + 1)
                    )
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7ef] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>

              </div>
            </div>
          )}

        </div>
      </div>



      {/* ==================================
          MOBILE FILTER BOTTOM SHEET
      ================================== */}

      <div
        className={`fixed inset-0 z-[100] lg:hidden ${filterOpen ? "" : "pointer-events-none"
          }`}
        aria-hidden={!filterOpen}
      >
        {/* Dark Overlay */}
        <div
          onClick={() => setFilterOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${filterOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Bottom Sheet */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          className={`absolute inset-x-0 bottom-0 flex h-[55vh] flex-col rounded-t-2xl bg-white shadow-2xl transition-transform duration-300 ease-out ${filterOpen
              ? "translate-y-0"
              : "translate-y-full"
            }`}
        >

          {/* Header */}
          <div className="shrink-0 px-4 pt-2">

            <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#e5e7ef]" />

            <div className="flex items-center justify-between border-b border-[#e5e7ef] pb-3">
              <div>
                <h3 className="text-base font-semibold text-[#202435]">
                  Filters
                </h3>

                <p className="mt-0.5 text-xs text-[#8b90a1]">
                  Refine your product search
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-1.5 text-[#8b90a1] transition hover:bg-[#f7f8fb]"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Scrollable Filter Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
            {filterOpen && (
              <ShopFilter {...filterProps} />
            )}
          </div>

          {/* Footer */}
          <div className="shrink-0 border-t border-[#e5e7ef] bg-white p-3">
            <div className="flex gap-3">

              <button
                type="button"
                onClick={clearAllFilters}
                className="flex-1 rounded-lg border border-[#e5e7ef] py-3 text-sm font-medium text-[#202435] transition hover:border-[#29bdf2]"
              >
                Clear All
              </button>

              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="flex-[1.5] rounded-lg bg-[#29bdf2] py-3 text-sm font-semibold text-white transition hover:bg-[#233a95]"
              >
                Show {totalProducts} Products
              </button>

            </div>
          </div>

        </div>
      </div>

    </main>
  );
}
