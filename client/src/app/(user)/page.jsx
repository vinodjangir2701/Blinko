"use client";
import { useMemo } from "react";
import HeroBanner from "../components/users/HeroBanner";
import CategorySection from "../components/users/Homepage/CategorySection";
import BenefitsStrip from "../components/users/home/BenefitsStrip";
import ProductSection, { useHomeProducts } from "../components/users/home/HomeProducts";
import { PromoGrid, WideBanner } from "../components/users/home/Banners";
import BrandStrip from "../components/users/home/BrandStrip";
import Newsletter from "../components/users/home/Newsletter";

export default function HomePage() {

  const { products, meta, loading } = useHomeProducts();
  const { bestSellers, deals, newArrivals } = useMemo(() => {
    const top = products.filter((p) => p.top_Selling);
    return {
      bestSellers: (top.length ? top : products).slice(0, 12),
      deals: [...products].filter((p) => Number(p.discountPercentage) > 0).sort((a, b) => b.discountPercentage - a.discountPercentage).slice(0, 12),
      newArrivals: [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 12),
    };
  }, [products]);

  return (
    <main className="flex flex-col gap-8 bg-[#fafbfc] pb-10 sm:gap-12">
      <HeroBanner />
      <BenefitsStrip />
      <CategorySection />
      <ProductSection name="best" title="Best Sellers" products={bestSellers} meta={meta} loading={loading} />
      <PromoGrid />
      <ProductSection name="deals" title="Biggest Discounts" subtitle="Save more on these picks" products={deals} meta={meta} loading={loading} />
      <WideBanner />
      <ProductSection name="new" title="New Arrivals" products={newArrivals} meta={meta} loading={loading} />
      <BrandStrip />
      <Newsletter />
    </main>
  );
}
