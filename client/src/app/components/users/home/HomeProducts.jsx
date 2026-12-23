"use client";
import { useEffect, useState } from "react";
import { getProduct } from "@/api/apicall";
import ProductCard from "../ProductCard";
import ProductSlider from "./ProductSlider";
import SectionHeading from "./SectionHeading";

const breakpoints = {
  640: { slidesPerView: 3, spaceBetween: 12 },
  900: { slidesPerView: 4, spaceBetween: 14 },
  1200: { slidesPerView: 5, spaceBetween: 16 },
};

 export function useHomeProducts() {
  const [data, setData] = useState({ products: [], meta: {}, loading: true });

  useEffect(() => {
    getProduct({ limit: "all", status: true }).then((res) =>
      setData({ products: res?.products || [], meta: res?.meta || {}, loading: false })
    );
  }, []);

  return data;
}

export default function ProductSection({ name, title, subtitle, products, meta, loading }) {
  if (!loading && products.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[1400px] px-4">
      <SectionHeading title={title} subtitle={subtitle} />
      {
      loading ? 
      (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={`h-[300px] animate-pulse rounded-lg bg-slate-100 ${i > 2 ? "hidden md:block" : ""}`} />
          ))}
        </div>
      ) : (
        <ProductSlider
          name={name}
          items={products}
          slidesPerView={2}
          breakpoints={breakpoints}
          renderItem={(product) => <ProductCard product={product} meta={meta} />}
        />
      )}
    </section>
  );
}
