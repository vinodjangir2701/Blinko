import Link from "next/link";
import { Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

 const columns = [
  { title: "Shop", links: [["All Products", "/shop"], ["Cart", "/cart"], ["Wishlist", "/wishlist"]] },
  { title: "My Account", links: [["Profile", "/account"], ["My Orders", "/account/orders"], ["Addresses", "/account/addresses"], ["Login / Register", "/login"]] },
];

 const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "X", href: "https://x.com", icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-[#202435]">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-8 px-4 py-10 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <img src="/logo.svg" alt="Blinko" width={140} height={50} />
          <p className="mt-3 text-sm text-[#7b8091]">Everything in one place.</p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="mb-3 text-[15px] font-semibold">{column.title}</h3>
            <ul className="space-y-2">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#5c6070] hover:text-[#233A95]">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h3 className="mb-3 text-[15px] font-semibold">Need Help?</h3>
          <a href="tel:+919549448840" className="flex items-center gap-2 text-lg font-semibold text-[#233A95]">
            <Phone size={18} /> 954-944-8840
          </a>
          <div className="mt-4 flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 hover:bg-[#233A95] hover:text-white">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 px-4 py-4 text-center text-[13px] text-[#7b8091]">
        © VNINEPIK. All rights reserved. · UPI · Cards · Net Banking · Cash on Delivery
      </div>
    </footer>
  );
}
