"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "./slider.css";

// name हर slider के लिए अलग रखें, ताकि arrows आपस में न टकराएँ
export default function ProductSlider({ name, items, renderItem, slidesPerView, breakpoints }) {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: `.${name}-prev`, nextEl: `.${name}-next` }}
        watchOverflow
        spaceBetween={10}
        slidesPerView={slidesPerView}
        breakpoints={breakpoints}
      >
        {items.map((item) => (
          <SwiperSlide key={item._id} className="!h-auto">
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" aria-label="Previous" className={`slider-arrow prev ${name}-prev`} />
      <button type="button" aria-label="Next" className={`slider-arrow next ${name}-next`} />
    </div>
  );
}
