
import Link from "next/link";
import { Heart } from "lucide-react";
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
  } = product;

  const discount = Number(discountPercentage) || 0;
  const isRecommended = top_Selling === true;
  const inStock = status === true;
  const oldPrice = originalPrice;
  const currentPrice = finalPrice;



  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-xl border border-[#e5e7ef] bg-white p-2.5 sm:p-4 transition-all duration-200 hover:z-20 hover:border-[#c5c9dc] hover:shadow-[0_12px_35px_rgba(32,36,53,0.10)]">
      {/* Product badges */}
      <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
        {discount > 0 && (
          <span className="rounded-md bg-[#29bdf2] px-2 py-0.5 text-[12px] font-semibold text-white sm:text-[14px]">
            {discount}%
          </span>
        )}
        {isRecommended && (
          <span className="rounded-md bg-[#f55815] px-2 py-0.5 text-[10px] font-semibold text-white sm:text-[12px]">
            TOP PICK
          </span>
        )}
      </div>

      {/* Wishlist: mobile पर hover नहीं होता, इसलिए हमेशा दिखता है */}
      <button
        type="button"
        aria-label="Add to wishlist"
        className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e7ef] bg-white shadow-sm"
        onClick={() => dispatcher(addToWishlist({
          ...product,
          thumbnail: meta?.ProductImgBaseUrl + product.thumbnail,
          quantity: 1
        }))}
      >
        <Heart size={18} strokeWidth={1.6} fill={selectedWishlist ? "#ed174b" : "#fff"} stroke={selectedWishlist ? "#ed174b" : "#202435"} />
      </button>

      {/* Product image */}
      <Link href={`/product/${slug || _id}`} className="mt-7 flex aspect-square items-center justify-center overflow-hidden">
        <Image
          src={meta?.ProductImgBaseUrl + thumbnail}
          alt={name || "Product"}
          loading="lazy"
          className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
          width={300}
          height={300}
          unoptimized
        />
      </Link>

      {/* Product details */}
      <div className="flex flex-1 flex-col pt-3">
        <Link href={`/product/${slug || _id}`} className="line-clamp-2 min-h-[40px] text-[14px] font-medium leading-5 text-[#303446] hover:text-[#29bdf2] sm:text-[16px]">
          {name}
        </Link>

        <p className={`mt-2 text-[11px] font-medium sm:text-[12px] ${inStock ? "text-[#00a849]" : "text-[#ed174b]"}`}>
          {inStock ? "IN STOCK" : "OUT OF STOCK"}
        </p>

        {/* Price */}
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="text-[17px] font-semibold text-[#e31845] sm:text-[20px]">
            ${Number(currentPrice).toFixed(2)}
          </span>
          {oldPrice != null && Number(oldPrice) > Number(currentPrice) && (
            <span className="text-[13px] text-[#a5a8b8] line-through sm:text-[15px]">
              ${Number(oldPrice).toFixed(2)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3">
          <AddToCartBtn product={product} ProductImgBaseUrl={meta?.ProductImgBaseUrl} inStock={inStock} />
        </div>
      </div>
    </article>
  );
}
