"use client"
import Slider from "react-slick";
import ProductCard from "../ProductCard";
import { useEffect, useState } from "react";
import { getProduct } from "@/api/apicall";
 


export default function PopulerProduct() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    autoplay: true,
    autoplaySpeed: 3000,
  };


  const [products, setProducts] = useState([]);
  const [layout, setLayout] = useState(4);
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

  return (
    <div className="m-auto w-[1240px] overflow-hidden border">
      <Slider {...settings}>


        <div>
           <ProductCard products={products} meta={meta}/>
        </div>

         
      </Slider>
    </div>
  );
}