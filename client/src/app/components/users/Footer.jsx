
import Link from "next/link";

const footerCategories = [
  {
    title: "ELECTRONICS",
    links: [
      "Mobiles & Accessories",
      "Laptops & Computers",
      "Headphones",
      "Smart Watches",
      "Cameras",
      "Gaming Accessories",
      "Televisions",
    ],
  },
  {
    title: "FASHION",
    links: [
      "Men's Clothing",
      "Women's Clothing",
      "Shoes",
      "Watches",
      "Bags & Wallets",
      "Jewellery",
      "Fashion Accessories",
    ],
  },
  {
    title: "HOME & FURNITURE",
    links: [
      "Furniture",
      "Home Decor",
      "Kitchen Essentials",
      "Lighting",
      "Bedding",
      "Storage & Organization",
      "Home Appliances",
    ],
  },
  {
    title: "BEAUTY & PERSONAL CARE",
    links: [
      "Skin Care",
      "Hair Care",
      "Makeup",
      "Fragrances",
      "Personal Hygiene",
      "Bath & Body",
      "Grooming",
    ],
  },
  {
    title: "GROCERY & ESSENTIALS",
    links: [
      "Fresh Fruits",
      "Fresh Vegetables",
      "Dairy Products",
      "Snacks & Beverages",
      "Breakfast Foods",
      "Packaged Foods",
      "Household Essentials",
    ],
  },
];

const benefits = [
  { icon: "♧", text: "Quality products for everyday needs" },
  { icon: "♧", text: "Free delivery on eligible orders" },
  { icon: "％", text: "Daily mega discounts" },
  { icon: "$", text: "Great prices across categories" },
];

function FooterIcon({ children, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 w-full text-[#202435]">
      {/* Benefits and category links */}
      <div className="bg-[#f7f8fb]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
          {/* Benefits */}
          <div className="grid grid-cols-1 border-b border-[#e5e7ef] py-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-4 border-[#e5e7ef] px-5 py-3 first:pl-0 sm:border-r lg:last:border-r-0"
              >
                <FooterIcon className="h-7 w-7 shrink-0 text-xl">
                  {icon}
                </FooterIcon>

                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* Category columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8 lg:py-16">
            {footerCategories.map((category) => (
              <div key={category.title}>
                <h3 className="mb-6 text-[14px] font-medium uppercase">
                  {category.title}
                </h3>

                <ul className="space-y-3">
                  {category.links.map((link) => (
                    <li key={link}>
                      <Link
                        href={`/shop?search=${encodeURIComponent(link)}`}
                        className="text-[14px] text-[#71778a] transition hover:text-[#233A95]"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact and app section */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col justify-between gap-8 border-b border-[#e5e7ef] py-10 lg:flex-row lg:items-center">
          {/* Contact */}
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#e5e7ef] text-2xl">
              <FooterIcon>♧</FooterIcon>
            </div>

            <div>
              <a
                href="tel:+918800555555"
                className="text-[22px] font-semibold"
              >
                8 800 555-55
              </a>

              <p className="mt-1 text-[13px] text-[#9b9eaa]">
                Working 8:00 - 22:00
              </p>
            </div>
          </div>

          {/* App downloads */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-left lg:text-right">
              <p className="text-[15px] font-semibold">
                Download App on Mobile:
              </p>

              <p className="text-[13px] text-[#9b9eaa]">
                15% discount on your first purchase
              </p>
            </div>

            <Link
              href="/app"
              aria-label="Download on Google Play"
              className="flex h-10 items-center rounded bg-black px-3 text-white"
            >
              <span className="text-lg">▶</span>

              <span className="ml-2 text-[11px] leading-tight">
                GET IT ON
                <strong className="block text-sm">Google Play</strong>
              </span>
            </Link>

            <Link
              href="/app"
              aria-label="Download on the App Store"
              className="flex h-10 items-center rounded bg-black px-3 text-white"
            >
              <span className="text-xl">●</span>

              <span className="ml-2 text-[11px] leading-tight">
                Download on the
                <strong className="block text-sm">App Store</strong>
              </span>
            </Link>

            {/* Social links */}
            <div className="flex items-center gap-2 lg:ml-3">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7ef] text-lg font-bold text-[#233A95] transition hover:bg-[#f3f4f7]"
              >
                f
              </a>

              <a
                href="https://twitter.com"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7ef] text-lg text-[#233A95] transition hover:bg-[#f3f4f7]"
              >
                𝕏
              </a>

              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e7ef] text-xl text-[#233A95] transition hover:bg-[#f3f4f7]"
              >
                ◎
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and policies */}
        <div className="flex flex-col justify-between gap-5 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-[13px] text-[#9b9eaa]">
              Copyright   © VNINEPIK. All rights reserved.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {["VISA", "Mastercard", "PayPal", "Stripe", "UPI"].map(
                (payment) => (
                  <span
                    key={payment}
                    className="border border-[#e5e7ef] bg-white px-2 py-1 text-[10px] font-semibold text-[#626879]"
                  >
                    {payment}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3 text-[13px] text-[#9b9eaa]">
            <Link
              href="/privacy-policy"
              className="hover:text-[#233A95]"
            >
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-[#233A95]">
              Terms and Conditions
            </Link>

            <Link
              href="/cookie-policy"
              className="hover:text-[#233A95]"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
