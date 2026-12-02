
import Link from "next/link";
import { Check, Expand, Heart, Star } from "lucide-react";
import Image from "next/image";
import AddToCartBtn from "./AddToCartBtn";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "@/Redux/features/cartSlice";

export default function ProductCard({ product, meta }) {

  const dispatcher = useDispatch();

  // To show card in shop page 
  const { wishlistItems } = useSelector((state) => state.cart);
  const selectedWishlist = wishlistItems.find((item) => item._id === product._id);
  
  const {
    _id,
    name,
    slug,
    thumbnail,
    finalPrice,
    originalPrice,
    discountPercentage,
    top_Selling,
    status,
    rating = 4, // DB me nahi hai, static default
    reviews = 1, // DB me nahi hai, static default
  } = product;

  const discount = Number(discountPercentage) || 0;
  const isRecommended = top_Selling === true;
  const inStock = status === true;
  const oldPrice = originalPrice;
  const currentPrice = finalPrice;



  return (
    <article className="group relative flex h-full min-w-0 flex-col border border-[#e5e7ef] bg-white p-4 transition-all duration-200 hover:z-20 hover:rounded-xl hover:border-[#c5c9dc] hover:shadow-[0_12px_35px_rgba(32,36,53,0.10)]">
      {/* Product badges */}
      <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">

        {discount > 0 && (
          <span className="rounded-md bg-[#29bdf2] px-2 py-0.5 text-[16px] font-semibold leading-[21px] text-white">
            {discount}%
          </span>
        )}

        {isRecommended && (
          <span className="rounded-md bg-[#f55815] px-2 py-0.5 text-[13px] font-semibold text-white">
            RECOMMENDED
          </span>
        )}

      </div>

      {/* Hover actions */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-2 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">    
        {/* group-hover:translate-x-0 group-hover:opacity-100 */}
        <button
          type="button"
          aria-label="View product"
          className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#e5e7ef] bg-white text-[#202435] shadow-sm transition hover:text-[#29bdf2]"
        ><Expand size={20} strokeWidth={1.6} />
        </button>

        <button
          type="button"
          className={`flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#e5e7ef] bg-white shadow-sm transition hover:text-[#ed174b] text-[#202435] `}
          onClick={() => dispatcher(addToWishlist({
            ...product,
            thumbnail: meta?.ProductImgBaseUrl + product.thumbnail,
            quantity: 1
          }))}
        >
          <Heart
            size={23}
            strokeWidth={1.6}
            fill={selectedWishlist ? "#ed174b" : "#fff"}
            stroke={selectedWishlist ? "#ed174b" : "#202435"}
          />
        </button>
      </div>

      {/* Product image */}
      <Link
        href={`/product/${slug}`}
        className="flex h-[220px] items-center justify-center overflow-hidden"
      >
        <Image
          src={meta?.ProductImgBaseUrl + thumbnail}
          alt={name || "Product"}
          loading="lazy"
          className="h-full w-full object-contain p-0 sm:p-3 transition-transform duration-300 group-hover:scale-105"
          width={300}
          height={300}
          unoptimized
        />
      </Link>

      {/* Product details */}
      <div className="flex flex-1 flex-col pt-0 sm:pt-4">
        <Link
          href={`/product/${slug || _id}`}
          className="line-clamp-2 text-[18px] font-medium leading-5 text-[#303446] transition hover:text-[#29bdf2] truncate"
        >
          {name}
        </Link>

        <p className={`mt-3 text-[12px] font-medium ${inStock ? "text-[#00a849]" : "text-[#ed174b]"}`}>
          {inStock ? "IN STOCK" : "OUT OF STOCK"}
        </p>

        {/* Rating */}
        <div className="hidden mt-3 sm:flex items-center gap-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                fill={star <= Math.round(Number(rating)) ? "#ffbf00" : "#d9dbe5"}
                strokeWidth={0}
              />
            ))}
          </div>

          <span className="text-[14px] text-[#7b8091]">{reviews}</span>
        </div>

        {/* Price */}
        <div className="mt-2 sm:mt-5 mb-2 sm:mb-0 flex min-h-[28px] flex-wrap items-center gap-3">
          {oldPrice != null && Number(oldPrice) > Number(currentPrice) && (
            <span className="text-[16px] font-medium text-[#c5c7d4] line-through">
              ${Number(oldPrice).toFixed(2)}
            </span>
          )}

          <span className="text-[20px] font-medium text-[#e31845]">
            ${Number(currentPrice).toFixed(2)}
          </span>
        </div>

        {/* Hover button */}
        <div className="mt-3 sm:mt-7">
          <AddToCartBtn product={product}  ProductImgBaseUrl={meta?.ProductImgBaseUrl} inStock={inStock} />
        </div>

      </div>
    </article>
  );
}