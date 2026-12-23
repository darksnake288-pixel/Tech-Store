import type { Metadata } from "next";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import ServiceHighlights from "../components/ServiceHighlights";
import TestimonialCarousel from "../components/TestimonialCarousel";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Tech Store, our family-run showroom, custom PC team, and warranty promise.",
};

export default function AboutPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1410px] px-4 py-8 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12px] text-[#666666]"
        >
          <Link href="/" className="hover:text-[#0156FF]">
            Home
          </Link>
          <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
          <span className="font-medium text-black">About Us</span>
        </nav>

        <h1 className="mb-8 text-[28px] font-semibold text-black sm:text-[32px]">
          About Us
        </h1>
      </div>

      {/* Alternating Figma About bands */}
      <section className="w-full bg-[#020203] py-16 text-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-lg text-[30px] font-semibold leading-tight sm:text-[40px]">
            A Family That Keeps On Growing
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-[27px] text-white/80">
            We always aim to please the home market, supplying great computers and
            hardware at great prices to non-corporate customers, through our retail
            showroom and online store. Tech Store is proudly operated by enthusiasts
            who build, benchmark, and service every PC we ship.
          </p>
        </div>
      </section>

      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[28px] font-semibold text-black sm:text-[36px]">
            The Highest Quality of Products
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[27px] text-[#333333]">
            We guarantee the highest quality of the products we sell. Several decades
            of successful operation and millions of satisfied customers let us be
            certain about that. All items we sell pass through a thorough quality
            control inspection before leaving our bench.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#020203] py-16 text-white">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[28px] font-semibold sm:text-[36px]">
            We Deliver to Any Regions
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[27px] text-white/80">
            Every order ships double-boxed with insured tracking and shock-resistant
            internal packaging for custom desktops. Local customers can also pick up
            directly from our showroom within 2 hours for in-stock gear.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-11 items-center rounded-[50px] bg-[#0156FF] px-7 text-[13px] font-semibold text-white transition-colors hover:bg-[#0043CC]"
          >
            Contact Our Showroom
          </Link>
        </div>
      </section>

      <TestimonialCarousel />
      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
