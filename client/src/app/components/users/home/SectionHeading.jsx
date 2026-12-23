import Link from "next/link";

export default function SectionHeading({ title, subtitle, href = "/shop" }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3 sm:mb-6">
      <div className="min-w-0">
        <h2 className="text-[20px] font-bold text-[#202435] sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] text-[#7b8091] sm:text-sm">{subtitle}</p>}
      </div>
      <Link href={href} className="shrink-0 text-sm font-semibold text-[#233A95] hover:underline">
        View All
      </Link>
    </div>
  );
}
