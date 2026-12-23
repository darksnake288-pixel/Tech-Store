"use client";

import { useState } from "react";
import Link from "next/link";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import { FAQS } from "../data/products";
import ServiceHighlights from "../components/ServiceHighlights";

export default function FaqPage() {
  const [openId, setOpenId] = useState<number | null>(FAQS[0]?.id ?? null);

  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12px] text-[#666666]"
        >
          <Link href="/" className="hover:text-[#0156FF]">
            Home
          </Link>
          <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
          <span className="font-medium text-black">FAQ &amp; Zip Financing</span>
        </nav>

        <h1 className="text-[28px] font-semibold text-black sm:text-[32px]">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-[15px] text-[#666666]">
          Everything you need to know about shipping, Zip interest-free payments,
          warranties, and showroom repairs.
        </p>

        <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0156FF]">
                      {item.category}
                    </span>
                    <span className="mt-1 block text-[16px] font-semibold text-black">
                      {item.question}
                    </span>
                  </div>
                  <FaChevronDown
                    className={`h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#0156FF]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="animate-fade-in pb-5 text-[14px] leading-relaxed text-[#444444]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-lg bg-[#F5F7FF] p-7 text-center">
          <h2 className="text-[18px] font-semibold text-black">
            Still have a question?
          </h2>
          <p className="mt-1 text-[14px] text-[#666666]">
            Our showroom specialists are ready to help with build compatibility and orders.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex h-11 items-center rounded-[50px] bg-[#0156FF] px-7 text-[13px] font-semibold text-white hover:bg-[#0043CC]"
          >
            Contact Us
          </Link>
        </div>
      </div>
      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
