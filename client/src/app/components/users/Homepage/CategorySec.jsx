"use client";
import React from "react";
import Slider from "react-slick";

const categories = [
  { id: 1, name: "Fruits & Vegetables", items: 24, emoji: "🥦" },
  { id: 2, name: "Dairy & Eggs", items: 18, emoji: "🥚" },
  { id: 3, name: "Bakery", items: 12, emoji: "🍞" },
  { id: 4, name: "Snacks", items: 40, emoji: "🍿" },
  { id: 5, name: "Beverages", items: 31, emoji: "🥤" },
  { id: 6, name: "Meat & Fish", items: 15, emoji: "🐟" },
  { id: 7, name: "Staples", items: 28, emoji: "🌾" },
  { id: 8, name: "Personal Care", items: 22, emoji: "🧴" },
];

function SampleNextArrow({ className, onClick }) {
    return (
      <button
        type="button"
        className={`${className} custom-arrow next-arrow`}
        onClick={onClick}
        aria-label="Next slide"
      >
        {/* <img src="arrow-right.svg" alt="" className="w-2 absolute right-2.0"/> */}
      </button>
    );
  }

  function SamplePrevArrow({ className, onClick }) {
    return (
      <button
        type="button"
        className={`${className} custom-arrow prev-arrow`}
        onClick={onClick}
        aria-label="Previous slide"
      >
        {/* <img src="arrow-left.svg" alt="" className="w-2 absolute left-2.0" /> */}
      </button>
    );
  }

export default function CategorySection() { 

  const settings = {
    dots: false,
    arrows: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: false,
    swipeToSlide: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-8">

      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-2xl font-bold text-slate-800">
          Shop by Category
        </h2>

        <a
          href="#"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          View All
        </a>
      </div>

      <div className="category-slider">
        <Slider {...settings}>
          {categories.map((c) => (
            <div key={c.id} className="px-2 py-3">
              <a
                href="#"
                className="group flex flex-col items-center rounded-xl border border-slate-100 bg-white p-4 text-center transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 text-4xl transition group-hover:bg-blue-50">
                  {c.emoji}
                </div>

                <h3 className="mt-3 text-sm font-semibold text-slate-800">
                  {c.name}
                </h3>

                <p className="text-xs text-slate-400">
                  {c.items} items
                </p>
              </a>
            </div>
          ))}
        </Slider>
      </div>

    </section>
  );
}
