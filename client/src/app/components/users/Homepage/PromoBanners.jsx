
import Image from "next/image";
import Link from "next/link";

const banners = [
  {
    id: 1,
    offer: "WEEKEND DISCOUNT 40%",
    title: "Cookie and Ice Cream",
    subtitle: "Blinko Weekend Discount",
    image: "/promo-banner-1.jpg",
    button: "Shop Now",
    href: "/shop",
    buttonColor: "bg-[#233A95]",
  },
  {
    id: 2,
    offer: "WEEKEND DISCOUNT 30%",
    title: "Cookie and Ice Cream",
    subtitle: "Blinko Weekend Discount",
    image: "/promo-banner-2.jpg",
    button: "Shop Now",
    href: "/shop",
    buttonColor: "bg-[#e31845]",
  },
];

export default function PromoBanners() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-4">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">

        {banners.map((banner) => (
          <div
            key={banner.id}
            className="relative flex min-h-[280px] sm:min-h-[310px] overflow-hidden rounded-lg bg-[#f5e9ed]"
          >

            {/* Background Image */}
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />

            {/* Content */}
            <div className="relative z-10 flex w-full items-center p-6 sm:p-8 md:p-10">

              <div className="max-w-[270px]">

                <p className="text-[12px] sm:text-[16px] font-medium text-[#ff5848]">
                  {banner.offer}
                </p>

                <h3 className="mt-3 text-[27px] sm:text-[34px] font-semibold leading-[1.15] text-[#30364c]">
                  {banner.title}
                </h3>

                <p className="mt-4 text-[16px] sm:text-[18px] text-[#4c5268]">
                  {banner.subtitle}
                </p>

                <Link
                  href={banner.href}
                  className={`mt-8 inline-flex min-w-[155px] items-center justify-center rounded-full px-6 py-2 text-[16px] font-semibold text-white transition hover:opacity-90 ${banner.buttonColor}`}
                >
                  {banner.button}
                </Link>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}
