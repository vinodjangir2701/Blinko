import { BadgePercent, Headphones, ShieldCheck, Truck } from "lucide-react";

// ये दावे अपनी असली policy के हिसाब से बदल लें
const benefits = [
  { icon: Truck, title: "Free Delivery", text: "On eligible orders" },
  { icon: ShieldCheck, title: "Secure Payment", text: "UPI, cards & COD" },
  { icon: BadgePercent, title: "Best Offers", text: "Discounts on top items" },
  { icon: Headphones, title: "Support", text: "We are here to help" },
];

export default function BenefitsStrip() {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 sm:p-4">
            <Icon className="shrink-0 text-[#233A95]" size={26} strokeWidth={1.6} />
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[#202435] sm:text-[15px]">{title}</p>
              <p className="text-[12px] text-[#7b8091] sm:text-[13px]">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
