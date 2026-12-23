import Link from "next/link";
import { BRANDS } from "../data/products";

export default function BrandLogos() {
  return (
    <section
      aria-label="Shop by brand"
      className="mx-auto w-full max-w-[1410px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="grid grid-cols-2 items-center gap-4 border-y border-neutral-100 py-7 sm:grid-cols-4 lg:grid-cols-7">
        {BRANDS.map((brand) => (
          <Link
            key={brand.slug}
            href={`/products?brand=${encodeURIComponent(brand.name)}`}
            className="flex h-16 items-center justify-center rounded-md px-3 text-[#666666] opacity-75 transition-all hover:bg-[#F5F7FF] hover:text-[#0156FF] hover:opacity-100"
          >
            <span className={brand.style}>{brand.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
