"use client"
import Link from "next/link";
import { FaStar, FaFacebookF, FaInstagram } from "react-icons/fa";
import { LuChevronLeft, LuChevronRight, LuMinus, LuPlus, LuCheck, LuHeart, LuGitCompareArrows, LuShare2, LuTruck, LuShieldCheck, LuCircleDollarSign, } from "react-icons/lu";
import ProductCard from "@/app/components/users/ProductCard";
import { use, useEffect, useState } from "react";
import { getProductBySlug } from "@/api/apicall";
import { useParams } from "next/navigation";
import Image from "next/image";
import AddToCartBtn from "@/app/components/users/AddToCartBtn";
import { qtyChange } from "@/Redux/features/cartSlice";
import { useDispatch, useSelector } from "react-redux";

// const product = {
//   _id: "2",
//   name: "Angie's Boomchickapop Sweet & Salty Kettle Corn",
//   slug: "boomchickapop-kettle-corn",
//   images: [
//     "/images/products/product-3.jpg",
//     "/images/products/product-3-2.jpg",
//     "/images/products/product-3-3.jpg",
//   ],
//   brandId: Frito Lay,
//   categoryIds: "Biscuits & Snacks",
//   colorIds: "Yellow",
//   originalPrice: 7.99,
//   finalPrice: 7.99,
//   discountPercentage: 74;
//   rating: 4,
//   thumbnail: "/images/products/product-3.jpg",
//   reviews: [],
//   sku: "BEC4CURT",
//   shortDescription:
//     "Vivamus adipiscing nisl ut dolor dignissim semper. Nulla luctus malesuada tincidunt. Class aptent taciti sociosqu ad litora torquent.",
//   longDescription:
//     "Vivamus adipiscing nisl ut dolor dignissim semper. Nulla luctus malesuada tincidunt. Class aptent taciti sociosqu ad litora torquent.",
//   amountOptions: ["250 grams", "500 Grams", "1 KG"],
//   features: ["Type: Organic", "MFG: Jun 4, 2021", "LIFE: 70 days"],
//   top_Selling: true,
//   status: true,
// };




const Stars = () => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <FaStar
        key={star}
        size={16}
        color={star <= 3 ? "#ffbf00" : "#d9dbe5"}
      />
    ))}
  </div>
);

export default function ProductDetailPage() {



  const imageBaseUrl = `${process.env.NEXT_PUBLIC_BASE_API_URL}product/`;
  const { slug } = useParams();
  const [product, setProduct] = useState([]);
  const [tab, setTab] = useState(0);
  const [amount, setAmount] = useState(0);
  const [previewImages, setPreviewImages] = useState([]);
  const [meta, setMeta] = useState({});

  const [activeImg, setActiveImg] = useState(0);
  const mainImage = imageBaseUrl + previewImages[activeImg];
  const inStock = product?.status === true;

  const dispatcher = useDispatch();
  const { cartItems } = useSelector((store) => store.cart);


  const selectedCart = cartItems.find((item) => item._id === product._id);

 

  useEffect(() => {
    const fetchProduct = async () => {
      const { meta, product } = await getProductBySlug(slug);
      setProduct(product);
      setMeta(meta);
      setPreviewImages([product?.thumbnail, ...product?.images]);
    };
    fetchProduct();
  }, [slug])



  return (
    <main className="min-h-screen bg-[#f7f8fb] pb-16 text-[#202435]">
      <div className="mx-auto w-full max-w-[1400px] px-4">

        {/* Breadcrumb */}

        <div className="flex w-full min-w-0 flex-wrap items-center gap-2  px-3 py-4 text-[13px] uppercase text-[#8b90a1]">

          <Link href="/" className="shrink-0 hover:text-[#29bdf2]">
            Home
          </Link>
          <LuChevronRight size={14} className="shrink-0" />

          <Link href="/shop" className="shrink-0 hover:text-[#29bdf2]">
            Shop
          </Link>

          <LuChevronRight size={14} className="shrink-0" />

          <Link
            href="/shop"
            className="min-w-0 hover:text-[#29bdf2]"
          >
            {product.categoryIds?.map((category) => category.name).join(", ")}
          </Link>

          <LuChevronRight size={14} className="shrink-0" />

          <span className="min-w-0 line-clamp-1">
            {product.name}
          </span>

        </div>

        {/* Product overview */}
        <section className="rounded-md bg-white p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr_0.6fr]">
            {/* Images */}
            <div>
              <div className="relative flex h-[330px] items-center justify-center sm:h-[420px]">
                <Image
                  src={mainImage}
                  alt={product.name}
                  width={100}
                  height={100}
                  unoptimized
                  className="h-full w-full object-contain p-5"
                />
                <button
                  className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7ef] bg-white"
                  onClick={() => setActiveImg(activeImg === 0 ? previewImages.length - 1 : activeImg - 1)}
                >
                  <LuChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setActiveImg(activeImg === previewImages.length - 1 ? 0 : activeImg + 1)}
                  className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e7ef] bg-white">
                  <LuChevronRight size={20} />
                </button>
              </div>

              <div className="mt-5 flex justify-center gap-3">
                {previewImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`shrink-0 rounded-lg border-2 p-1 bg-white transition-all ${i === activeImg ? 'border-[color:var(--prime-color)]' : 'border-gray-200 hover:border-gray-400'
                      }`}
                  >
                    <Image
                      src={`${imageBaseUrl}${img}`}
                      width={64}
                      height={64}
                      alt={`thumbnail ${i + 1}`}
                      unoptimized
                      className="w-14 h-14 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product details */}
            <div>
              <h1 className="text-[30px] font-semibold leading-snug sm:text-[30px]">
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-[14px] text-[#8b90a1]">
                <span>Brand: {product.brandId?.name}</span>
                <span className="text-[#e5e7ef]">|</span>
                <span>SKU: BEC4CURT</span>
                <span className="text-[#e5e7ef]">|</span>
                <div className="flex items-center gap-2">
                  <Stars /> <span>2</span>
                </div>
              </div>



              <div className="flex flex-row items-center gap-4">
                <div className="flex flex-row items-center gap-2">
                  <p className="mt-5 text-[32px] font-bold text-[#e31845]">
                    ${product.finalPrice}
                  </p>
                  <p className="mt-5 text-[22px] font-medium line-through text-[#000]">
                    ${product.originalPrice}
                  </p>
                </div>
                <p className="mt-5 text-[14px] font-bold text-[#fff] bg-amber-600 inline-block rounded-full px-2 py-0.5">
                  {product.discountPercentage}% OFF
                </p>
              </div>


              <span className="mt-2 inline-block rounded-full bg-[#dff7e9] px-4 py-1 text-[13px] font-medium text-[#009b50]">
                IN STOCK
              </span>

              <p className="mt-5 text-[17px] leading-6 text-[#555760]">
                {product.shortDescription}
              </p>

              {/* Brands */}
              <div className="mt-6">
                <p className="mb-2 text-[15px] text-[#71778a]">Brand:</p>
                <div className="flex flex-wrap gap-2">
                  {product.brandId?.name}
                </div>
              </div>


              {/* Color */}
              <div className="mt-6">
                <p className="mb-2 text-[15px] text-[#71778a]">Color:</p>

                <div className="flex flex-wrap items-center gap-5">
                  {product.colorIds?.length > 0 ? (
                    product.colorIds.map((color) => (
                      <div key={color._id} className="flex items-center gap-2 ">
                        {/* Color Preview */}
                        <span
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: color.colorCode }}
                          title={color.name}
                        />

                        {/* Color Name */}
                        <span className="">
                          {color.name}
                        </span>
                      </div>
                    ))
                  ) : (
                    <span>No color</span>
                  )}
                </div>
              </div>


              {/* Amount */}
              <div className="mt-6">
                <p className="mb-2 text-[15px] text-[#71778a]">Quantity:</p>
                <div className="flex flex-wrap gap-2">
                  {["250 grams", "500 Grams", "1 KG"].map((quntity, index) => (
                    <span
                      key={index}
                      onClick={() => setAmount(index)}
                      className={`border px-4 py-2 cursor-pointer ${index === amount
                        ? "border-[#233A95] bg-[#233A95] text-white"
                        : "border-[#e5e7ef]"
                        }`}
                    >
                      {quntity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity and cart */}
              <div className="mt-8 flex flex-wrap items-center gap-3">

                <div className="flex h-[54px]  items-center rounded-full  bg-[#f0f1f6]">
                  <span 
                  className="flex h-12 w-12 items-center justify-center opacity-40"
                  onClick = {() => dispatcher(qtyChange({id: product._id, flag: "dec"}))}
                  >
                    <LuMinus size={16} />
                  </span>
                  <span className="min-w-6 text-center">{selectedCart?.quantity || 0}</span>
                  <span
                  className="flex h-12 w-12 items-center justify-center"
                  onClick = {() => dispatcher(qtyChange({id: product._id, flag: "inc"}))}
                  >
                    <LuPlus size={16} />
                  </span>
                </div>

                <div className="flex-1">
                  <AddToCartBtn product={product} inStock={inStock} ProductImgBaseUrl={meta?.ProductImgBaseUrl} />
                </div>

              </div>

              {/* Wishlist / compare */}
              <div className="mt-6 flex flex-wrap gap-6 text-[13px] uppercase text-[#8b90a1]">
                <span className="flex items-center gap-1.5">
                  <LuHeart size={16} /> Add to wishlist
                </span>
              </div>

              {/* Features */}
              <ul className="mt-7 space-y-2 border-b border-[#e5e7ef] pb-6 text-[16px] text-[#71778a]">
                {["Type: Organic", "MFG: Jun 4, 2021", "LIFE: 70 days"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <LuCheck size={16} className="text-[#00b35a]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2 text-[14px] text-[#8b90a1]">
                <p>Category: {product.categoryIds?.map((category) => category.name).join(", ")}</p>
                <p>Brand: {product.brandId?.name}</p>
              </div>

              <div className="mt-6 flex items-center gap-2">
                {[FaFacebookF, FaInstagram, LuShare2].map((Icon, index) => (
                  <span
                    key={index}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#233A95] text-white"
                  >
                    <Icon size={15} />
                  </span>
                ))}
              </div>
            </div>

            {/* Delivery info */}
            <aside className="space-y-3">
              <div className="bg-[#fff0f3] px-4 py-3 text-center text-[16px] text-[#e31845]">
                Important Info: We keep delivering.
              </div>

              <div className="space-y-5 rounded-md bg-[#f7f8fb] p-5">
                <div className="flex items-start gap-3">
                  <LuTruck size={22} className="shrink-0 text-[#71778a] mt-1" />
                  <p className="text-[14px] leading-4.5">Free Shipping apply to all orders over $100</p>
                </div>
                <div className="flex items-start gap-3">
                  <LuShieldCheck size={22} className="shrink-0 text-[#71778a] mt-1" />
                  <p className="text-[14px] leading-4.5">Guaranteed 100% Organic from natural farms</p>
                </div>
                <div className="flex items-start gap-3">
                  <LuCircleDollarSign size={22} className="shrink-0 text-[#71778a] mt-1" />
                  <p className="text-[14px] leading-4.5">1 Day Returns if you change your mind</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Description */}
        <section className="mt-8 rounded-md bg-white">
          <div className="flex flex-wrap border-b border-[#e5e7ef]">
            {["Description", "Additional Information", `Reviews (${4})`].map(
              (label, index) => (
                <span
                  key={label}
                  onClick={() => setTab(index)}
                  role="button"
                  className={`cursor-pointer border-b-2 px-6 py-5 text-[16px] uppercase ${index === tab ? "border-[#233A95] text-[#202435]" : "border-transparent text-[#9b9eaa]"}`}
                >
                  {label}
                </span>
              )
            )}
          </div>

          <div className="p-6 text-[18px] leading-8 text-[#71778a] sm:p-8">
            {
              tab === 0 && (
                <div dangerouslySetInnerHTML={{ __html: product?.longDescription, }}>
                </div>
              )
            }
          </div>
        </section>

        {/* Related products */}
        {/* <section className="mt-10">
          <h2 className="mb-5 text-[22px] font-medium uppercase">Related Products</h2>
          <div className="grid grid-cols-2 border-l border-t border-[#e5e7ef] lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <div key={item._id} className="min-w-0">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        </section> */}

      </div>
    </main>
  );
}