
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight, Star, ArrowRight } from "lucide-react";
import ProductCard from "../ProductCard";
import { getProduct } from "@/api/apicall";

 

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

export default function BestSellers() {

  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({});

  // fetch all products
  useEffect(() => {
    const fetchProduct = async () => {
      const { products, meta } = await getProduct({ limit: "all" });
      setProducts(products);
      setMeta(meta);
    };
    fetchProduct();
  }, []);


  const settings = {
    dots: false,
    arrows: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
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
          slidesToShow: 2,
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

    <section className="mx-auto w-full max-w-[1400px] px-4">
      {/* Section Heading */}
      <div className="mb-6 flex items-center justify-between gap-3 sm:mb-6">
        <h2 className="text-[24px] font-bold text-[#202435] sm:text-2xl">
          Best Sellers
        </h2>

        <Link
          href="/shop"
          className="shrink-0 text-[16px] font-semibold text-[#233A95] hover:underline sm:text-sm"
        >
          View All
        </Link>
      </div>

      {/* Products Slider */}
      <div className="bestSeller-slider">
        <Slider {...settings}>
          {
            products.map((product) => (
              <ProductCard key={product._id} product={product} meta={meta} />
            ))
          }
        </Slider>
      </div>


    </section>
  );
}
