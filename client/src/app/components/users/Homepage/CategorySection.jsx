"use client";

import React from "react";


import { getCategory } from "@/api/apicall";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";



export default function CategorySection() {

  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({});

  useEffect(() => {
    const fetchCategory = async () => {
      const { categories, meta } = await getCategory({ limit: "all" });
      setCategories(categories);
      setMeta(meta);
    }
    fetchCategory();
  }, []);


  const settings = {
    modules: [Navigation],
    navigation: { prevEl: ".best-prev", nextEl: ".best-next" },
    slidesPerView: 2,
    breakpoints: {
      768: { slidesPerView: 4 },
      1024: { slidesPerView: 6 },
    },
  };



  return (

    <section className="mx-auto max-w-[1400px] px-4 ">

      <div className="mb-2 flex items-center justify-between gap-3 sm:mb-6">
        <h2 className="text-[24px] font-bold text-[#202435] sm:text-2xl">
          Shop by Category
        </h2>

        <Link
          href="/shop"
          className="shrink-0 text-[16px] font-semibold text-[#233A95] hover:underline sm:text-sm"
        >
          View All
        </Link>
      </div>

      <div className="relative category-slider px-2 sm:px-0">
        <Swiper {...settings}>
          {categories?.map((category) => (
            <SwiperSlide key={category._id}>
              <div className="px-1 py-3">
                <a
                  href="#"
                  className="group flex flex-col items-center rounded-lg sm:rounded-xl border border-slate-100 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-slate-50 text-4xl transition group-hover:bg-blue-50">
                    <Image
                      src={meta?.CategoryImgBaseUrl + category.image}
                      alt={category.name}
                      width={60}
                      height={60}
                      unoptimized
                      className="h-10 w-10 object-contain sm:h-14 sm:w-14"
                    />
                  </div>

                  <h3 className="text-[15px] mt-3 mb-2 sm:text-sm font-semibold text-slate-800 line-clamp-2">
                    {category.name}
                  </h3>

                  <p className="text-xs text-slate-400">
                    {category.items || 0} items
                  </p>
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <button type="button" aria-label="Previous" className="slider-arrow prev best-prev" />
        <button type="button" aria-label="Next" className="slider-arrow next best-next" />
      </div>



    </section>

  );
}