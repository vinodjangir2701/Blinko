"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getBrand } from "@/api/apicall";
import ProductSlider from "./ProductSlider";
import SectionHeading from "./SectionHeading";

const breakpoints = { 640: { slidesPerView: 5 }, 1024: { slidesPerView: 7 } };

export default function BrandStrip() {
  const [brands, setBrands] = useState([]);
  const [meta, setMeta] = useState({});

  useEffect(() => {
    getBrand({ limit: "all", status: true }).then((res) => {
      setBrands(res?.brands || []);
      setMeta(res?.meta || {});
    });
  }, []);

  if (brands.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[1400px] px-4">
      <SectionHeading title="Popular Brands" />
      <ProductSlider
        name="brand"
        items={brands}
        slidesPerView={3}
        breakpoints={breakpoints}
        renderItem={(brand) => (
          <Link href="/shop" className="flex h-full flex-col items-center gap-2 rounded-xl border border-slate-100 bg-white p-3">
            <Image
              src={meta?.BrandImgBaseUrl + brand.image}
              alt={brand.name}
              width={90}
              height={60}
              unoptimized
              className="h-12 w-full object-contain"
            />
            <span className="line-clamp-1 text-[12px] text-slate-600">{brand.name}</span>
          </Link>
        )}
      />
    </section>
  );
}
