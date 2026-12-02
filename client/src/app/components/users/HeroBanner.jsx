"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import React from "react";
import Slider from "react-slick";

const slides = [
  {
    label: "EXCLUSIVE OFFER",
    discount: "-40% OFF",
    title: "Quality Guaranteed!",
    subtitle: "Only this week. Don’t miss...",
    price: "$14.35",
    image: "hero-banner-1.jpg",
    background: "#f1f1f1",
  },
  {
    label: "SPECIAL COLLECTION",
    discount: "-30% OFF",
    title: "Upgrade Your Lifestyle",
    subtitle: "Find your favorites at better prices.",
    price: "$49.99",
    image: "hero-banner-3.jpg",
    background: "#edf1f4",
  },
  {
    label: "LIMITED TIME OFFER",
    discount: "-15% OFF",
    title: "Shop More, Save More",
    subtitle: "Great products. Amazing value.",
    price: "$29.99",
    image: "hero-banner-4.jpg",
    background: "#edf1f4",
  },
];

export default function HeroBanner() {


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (


    <div className="slider-container">
      <Slider {...settings}>

        {slides.map((slide, index) => (
          <div key={index}>
            <section className="mx-auto w-full max-w-[1400px] sm:px-4 sm:pt-4 lg:pt-6">

              <div
                className="relative min-h-[380px] sm:rounded-lg overflow-hidden sm:min-h-[360px] lg:h-[440px] lg:min-h-0"
                style={{ backgroundColor: slide.background }}
              >

                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center sm:bg-right"
                  style={{
                    backgroundImage: `url("${slide.image}")`,
                  }}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-white/20 sm:bg-transparent" />

                {/* Content */}
                <div className="relative z-10 flex min-h-[380px] w-full items-center sm:min-h-[360px] lg:h-full">

                  <div className="max-w-[600px] px-5 py-8 sm:px-8 sm:py-10 lg:max-w-[900px] lg:px-[90px] lg:pr-[0px] lg:py-12">

                    {/* Offer Label & Discount */}
                    <div className="mb-3 flex flex-wrap items-center gap-2">

                      <span className="text-[13px] font-medium uppercase tracking-wider text-[#343747] sm:text-[16px]">
                        {slide.label}
                      </span>

                      <span className="rounded-full bg-[#d1eee1] px-3 py-1 text-[12px] font-semibold text-[#009b50] sm:text-sm">
                        {slide.discount}
                      </span>

                    </div>

                    {/* Title */}
                    <h1 className="max-w-[420px] sm:max-w-[920px] text-[30px] font-bold leading-[1.12] tracking-tight text-[#202435] sm:text-4xl lg:text-[50px]">
                      {slide.title}
                    </h1>

                    {/* Subtitle */}
                    <p className="mt-3 max-w-[350px] text-[16px] text-[#343747] sm:text-lg">
                      {slide.subtitle}
                    </p>

                    {/* Price */}
                    <div className="mt-6 flex items-baseline gap-2 sm:mt-8">

                      <span className="text-[16px] text-[#343747] sm:text-xl">
                        from
                      </span>

                      <span className="text-[32px] font-semibold tracking-tight text-[#e3184f] sm:text-4xl">
                        {slide.price}
                      </span>

                    </div>

                    {/* Shop Button */}
                    <Link
                      href="/shop"
                      className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#29bdf2] px-6 py-3 text-[16px] font-semibold text-white transition hover:bg-[#18aee4] sm:mt-8 sm:px-8 sm:text-lg"
                    >
                      Shop Now
                      <ArrowRight size={21} />
                    </Link>

                  </div>
                </div>

              </div>

            </section>
          </div>
        ))}
      </Slider>
    </div>


  );
}
