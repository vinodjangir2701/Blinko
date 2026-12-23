import Link from "next/link";
import { ArrowRight } from "lucide-react";

// image बदलनी हो तो public/ में नई file रखकर यहाँ नाम बदल दें
function Banner({ image, tag, title, className = "" }) {
  return (
    <Link
      href="/shop"
      className={`group relative flex min-h-[150px] items-center overflow-hidden rounded-xl bg-slate-100 bg-cover bg-right p-5 sm:min-h-[200px] sm:p-8 ${className}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="max-w-[60%]">
        <p className="text-[12px] font-semibold uppercase tracking-wide text-[#233A95]">{tag}</p>
        <h3 className="mt-1 text-[18px] font-bold leading-tight text-[#202435] sm:text-[26px]">{title}</h3>
        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#202435] group-hover:text-[#233A95]">
          Shop Now <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  );
}

export function PromoGrid() {
  return (
    <section className="mx-auto grid w-full max-w-[1400px] gap-3 px-4 md:grid-cols-2 md:gap-5">
      <Banner image="/promo-banner-1.jpg" tag="Snack time" title="Crunchy picks for your cravings" />
      <Banner image="/promo-banner-2.jpg" tag="Quick bites" title="Healthy snacks for every day" />
    </section>
  );
}

export function WideBanner() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4">
      <Banner image="/shopbanner.jpg" tag="Fresh & tasty" title="Everything for your kitchen" className="bg-center" />
    </section>
  );
}
