
"use client";

import { useState } from "react";
import {
  ChevronDown,
  Search,
  X,
  RotateCcw,
} from "lucide-react";

const defaultColors = [
  { name: "Black", value: "#202020" },
  { name: "White", value: "#ffffff" },
  { name: "Red", value: "#e31845" },
  { name: "Blue", value: "#2563eb" },
  { name: "Green", value: "#16a34a" },
  { name: "Yellow", value: "#facc15" },
  { name: "Gray", value: "#9ca3af" },
];

export default function ShopFilter({
  categories = [],
  brands = [],
  colors = defaultColors,
  filters,
  onFilterChange,
  onClear,
}) {
  const [expanded, setExpanded] = useState({
    category: true,
    brand: true,
    price: true,
    color: true,
    availability: true,
  });

  const [brandSearch, setBrandSearch] = useState("");

  const toggleSection = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updateFilter = (key, value) => {
    onFilterChange?.({
      ...filters,
      [key]: value,
    });
  };

  const toggleArrayValue = (key, value) => {
    const current = filters?.[key] || [];

    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];

    updateFilter(key, updated);
  };

  const Section = ({ title, section, children }) => (
    <div className="border-b border-[#e5e7ef] py-5">
      <button
        type="button"
        onClick={() => toggleSection(section)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-[15px] font-semibold text-[#202435]">
          {title}
        </span>

        <ChevronDown
          size={18}
          className={`text-[#8b90a1] transition-transform ${
            expanded[section] ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded[section] && (
        <div className="mt-4">{children}</div>
      )}
    </div>
  );

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearch.toLowerCase())
  );

  const selectedCount =
    (filters?.categories?.length || 0) +
    (filters?.brands?.length || 0) +
    (filters?.colors?.length || 0) +
    (filters?.availability ? 1 : 0);

  return (
    <div className="w-full bg-white">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e5e7ef] pb-4">
        <div>
          <h2 className="text-lg font-semibold text-[#202435]">
            Filter Products
          </h2>
          <p className="mt-1 text-xs text-[#8b90a1]">
            Refine your product search
          </p>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1.5 text-xs font-medium text-[#29bdf2] hover:text-[#233a95]"
        >
          <RotateCcw size={14} />
          Clear All
        </button>
      </div>

      {/* Active count */}
      {selectedCount > 0 && (
        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#f7f8fb] px-3 py-2">
          <span className="text-xs text-[#71778a]">
            {selectedCount} filters selected
          </span>

          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-[#e31845]"
          >
            Remove all
          </button>
        </div>
      )}

      {/* Category */}
      <Section title="Categories" section="category">
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category._id}
              className="flex cursor-pointer items-center justify-between gap-2 text-sm text-[#555b6e] hover:text-[#29bdf2]"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={(filters?.categories || []).includes(category._id)}
                  onChange={() =>
                    toggleArrayValue("categories", category._id)
                  }
                  className="h-4 w-4 accent-[#29bdf2]"
                />
                {category.name}
              </span>
            </label>
          ))}

          {categories.length === 0 && (
            <p className="text-xs text-[#8b90a1]">
              Categories will appear here.
            </p>
          )}
        </div>
      </Section>

      {/* Brand */}
      <Section title="Brands" section="brand">
        <div className="relative mb-3">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b90a1]"
          />

          <input
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Search brands..."
            className="w-full rounded-lg border border-[#e5e7ef] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#29bdf2]"
          />
        </div>

        <div className="max-h-[220px] space-y-3 overflow-y-auto">
          {filteredBrands.map((brand) => (
            <label
              key={brand._id}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#555b6e] hover:text-[#29bdf2]"
            >
              <input
                type="checkbox"
                checked={(filters?.brands || []).includes(brand._id)}
                onChange={() => toggleArrayValue("brands", brand._id)}
                className="h-4 w-4 accent-[#29bdf2]"
              />
              {brand.name}
            </label>
          ))}

          {filteredBrands.length === 0 && (
            <p className="text-xs text-[#8b90a1]">
              No brands found.
            </p>
          )}
        </div>
      </Section>

      {/* Price */}
      <Section title="Price Range" section="price">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs text-[#8b90a1]">
                Minimum
              </label>
              <input
                type="number"
                min="0"
                value={filters?.minPrice ?? ""}
                onChange={(e) =>
                  updateFilter("minPrice", e.target.value)
                }
                placeholder="Min price"
                className="w-full min-w-0 rounded-lg border border-[#e5e7ef] px-3 py-2.5 text-sm outline-none focus:border-[#29bdf2]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#8b90a1]">
                Maximum
              </label>
              <input
                type="number"
                min="0"
                value={filters?.maxPrice ?? ""}
                onChange={(e) =>
                  updateFilter("maxPrice", e.target.value)
                }
                placeholder="Max price"
                className="w-full min-w-0 rounded-lg border border-[#e5e7ef] px-3 py-2.5 text-sm outline-none focus:border-[#29bdf2]"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Colors */}
      <Section title="Colors" section="color">
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => {
            const selected = (filters?.colors || []).includes(color.name);

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={color.name}
                onClick={() => toggleArrayValue("colors", color.name)}
                className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                  selected
                    ? "border-[#29bdf2] ring-2 ring-[#29bdf2] ring-offset-2"
                    : "border-[#e5e7ef]"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-black/10"
                  style={{ backgroundColor: color.value }}
                />
              </button>
            );
          })}
        </div>
      </Section>

      {/* Availability */}
      <Section title="Availability" section="availability">
        <div className="space-y-3">
          {[
            { label: "In Stock", value: "in-stock" },
            { label: "Out of Stock", value: "out-of-stock" },
          ].map((item) => (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#555b6e]"
            >
              <input
                type="radio"
                name="availability"
                checked={filters?.availability === item.value}
                onChange={() => updateFilter("availability", item.value)}
                className="h-4 w-4 accent-[#29bdf2]"
              />
              {item.label}
            </label>
          ))}

          <button
            type="button"
            onClick={() => updateFilter("availability", "")}
            className="text-xs text-[#29bdf2] hover:underline"
          >
            All products
          </button>
        </div>
      </Section>

    </div>
  );
}
