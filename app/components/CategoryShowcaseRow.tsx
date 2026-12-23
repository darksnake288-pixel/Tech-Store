"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

interface CategoryShowcaseRowProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref: string;
  bannerImage: string;
  bannerGradient: string;
  fullBleedBanner?: boolean;
  products: Product[];
  tabs?: string[];
}

export default function CategoryShowcaseRow({
  title,
  subtitle,
  ctaLabel = "See All Products",
  ctaHref,
  bannerImage,
  bannerGradient,
  fullBleedBanner = false,
  products,
  tabs,
}: CategoryShowcaseRowProps) {
  const [activeTab, setActiveTab] = useState<string>("All");

  const visibleProducts = useMemo(() => {
    if (!tabs || activeTab === "All") return products.slice(0, 5);
    const filtered = products.filter((p) => p.series === activeTab);
    return (filtered.length > 0 ? filtered : products).slice(0, 5);
  }, [activeTab, products, tabs]);

  return (
    <section className="mx-auto w-full max-w-[1410px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Optional series tabs (Figma MSI Laptops / Desktops style) */}
      {tabs && tabs.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-4 border-b border-transparent pb-1 sm:gap-6">
          <button
            type="button"
            onClick={() => setActiveTab("All")}
            className={`cursor-pointer pb-1 text-[15px] font-semibold transition-colors sm:text-[16px] ${
              activeTab === "All"
                ? "border-b-2 border-[#0156FF] text-black"
                : "text-[#838383] hover:text-black"
            }`}
          >
            All {title}
          </button>
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer pb-1 text-[15px] font-semibold transition-colors sm:text-[16px] ${
                activeTab === tab
                  ? "border-b-2 border-[#0156FF] text-black"
                  : "text-[#838383] hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 overflow-hidden border border-neutral-100 bg-white lg:grid-cols-[233px_1fr]">
        {/* Left dark category card */}
        <Link
          href={ctaHref}
          className={`group relative flex min-h-[200px] flex-col items-center justify-between overflow-hidden p-6 text-center text-white lg:min-h-[350px] ${bannerGradient}`}
        >
          {fullBleedBanner ? (
            <>
              <Image
                src={bannerImage}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 233px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/30"
                aria-hidden="true"
              />
            </>
          ) : (
            <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center opacity-25 transition-all duration-300 group-hover:scale-105 group-hover:opacity-40">
              <Image
                src={bannerImage}
                alt=""
                width={180}
                height={180}
                className="h-[150px] w-[150px] object-contain"
                aria-hidden="true"
              />
            </div>
          )}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
            <h2 className="text-[22px] font-bold leading-[1.3] tracking-tight drop-shadow-sm">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1.5 text-[12px] text-white/80 drop-shadow-sm">{subtitle}</p>
            )}
          </div>
          <span className="relative z-10 text-[13px] font-normal text-white underline underline-offset-4 transition-colors group-hover:text-[#93C5FD]">
            {ctaLabel}
          </span>
        </Link>

        {/* Right product cards grid */}
        <div className="grid grid-cols-1 divide-y divide-neutral-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:grid-cols-3 xl:grid-cols-5">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
