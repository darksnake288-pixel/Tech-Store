"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Slide {
  id: string;
  type: "image" | "promo";
  href: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  cta?: string;
  accent?: string;
  productImage?: string;
}

const slides: Slide[] = [
  {
    id: "eofy-deal",
    type: "image",
    href: "/products?deals=true",
  },
  {
    id: "custom-builds",
    type: "promo",
    badge: "CUSTOM SERIES 2026",
    title: "HAND-BUILT GAMING RIGS",
    subtitle:
      "Individually sleeved cables, calibrated airflow, and 3-year showroom warranty included.",
    cta: "Explore Custom Builds",
    href: "/desktop-pcs",
    accent: "from-[#070B1A] via-[#131C3A] to-[#0156FF]/60",
    productImage: "/Images/image29(2).png",
  },
  {
    id: "msi-laptops",
    type: "promo",
    badge: "ULTRA-THIN POWER",
    title: "MSI STEALTH & RAIDER LAPTOPS",
    subtitle:
      "Up to 300Hz displays, Cooler Boost Trinity+ thermals, and Zip 6-month interest-free financing.",
    cta: "Shop Gaming Laptops",
    href: "/laptops",
    accent: "from-[#0B0B0D] via-[#1F1016] to-[#C94D3F]/50",
    productImage: "/Images/image29(3).png",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const current = slides[active];

  return (
    <section
      aria-label="Featured promotions"
      className="mx-auto w-full max-w-[1410px] px-4 pt-2 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="group relative overflow-hidden bg-black">
        {current.type === "image" ? (
          <Link href={current.href} className="block w-full">
            <Image
              src="/logos/Group56.png"
              width={1398}
              height={328}
              alt="MSI EOFY Deal — Score a bonus gaming monitor when you buy any selected MSI gaming desktop"
              className="h-auto min-h-[160px] w-full object-cover sm:min-h-[220px]"
              priority
            />
          </Link>
        ) : (
          <div
            className={`animate-fade-in relative flex min-h-[220px] w-full flex-col items-center justify-between gap-6 bg-gradient-to-r px-12 py-8 sm:min-h-[280px] md:flex-row md:px-20 lg:min-h-[328px] ${current.accent}`}
          >
            <div className="max-w-xl text-center md:text-left">
              <span className="inline-block border border-white/50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-white">
                {current.badge}
              </span>
              <h2 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight text-white sm:text-[36px] lg:text-[42px]">
                {current.title}
              </h2>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/80 sm:text-[15px]">
                {current.subtitle}
              </p>
              <Link
                href={current.href}
                className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[50px] bg-white px-7 text-[13px] font-bold uppercase tracking-wide text-black transition-all hover:bg-[#0156FF] hover:text-white"
              >
                {current.cta}
              </Link>
            </div>
            {current.productImage && (
              <div className="relative flex h-[160px] w-[200px] shrink-0 items-center justify-center sm:h-[220px] sm:w-[260px]">
                <Image
                  src={current.productImage}
                  alt={current.title ?? "Featured product"}
                  width={260}
                  height={260}
                  className="h-full w-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.65)]"
                />
              </div>
            )}
          </div>
        )}

        {/* Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-0 top-1/2 flex h-12 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-full bg-black/55 text-white transition-colors hover:bg-black/80"
        >
          <FaChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-0 top-1/2 flex h-12 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-l-full bg-black/55 text-white transition-colors hover:bg-black/80"
        >
          <FaChevronRight className="h-3.5 w-3.5" />
        </button>

        {/* Indicators */}
        <div
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2"
          role="tablist"
          aria-label="Hero slides"
        >
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active === idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                active === idx
                  ? "w-6 bg-[#0156FF]"
                  : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
