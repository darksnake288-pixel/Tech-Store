"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { FaTimes } from "react-icons/fa";
import { formatPrice, PRODUCTS } from "../data/products";

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      onClick={onClose}
    >
      <div
        className="animate-slide-up w-full max-w-[680px] overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3.5 sm:px-5"
        >
          <CiSearch className="h-6 w-6 shrink-0 text-[#0156FF]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search entire store here… (e.g. MSI, RTX, Monitor, Trident)"
            className="flex-1 bg-transparent text-[14px] text-black placeholder:text-[#A2A6B0] focus:outline-none sm:text-[15px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="cursor-pointer rounded px-2 py-1 text-[12px] font-medium text-[#666666] hover:bg-neutral-100"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-black hover:bg-neutral-100"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4">
          <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#A2A6B0]">
            {query.trim() ? `Matches (${results.length})` : "Popular Products"}
          </p>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[14px] font-medium text-black">
                No products matched &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[#666666]">
                Try searching for MSI, RTX, Laptop, Monitor, or Custom Build.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-100">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3.5 rounded-lg p-2 transition-colors hover:bg-[#F5F7FF]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={52}
                      height={52}
                      className="h-[52px] w-[52px] shrink-0 rounded border border-neutral-100 bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-black">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#666666]">
                        {item.brand} &middot;{" "}
                        <span
                          className={
                            item.inStock ? "text-[#78A962]" : "text-[#C94D3F]"
                          }
                        >
                          {item.inStock ? "In stock" : "Check availability"}
                        </span>
                      </p>
                    </div>
                    <span className="shrink-0 text-[14px] font-semibold text-black">
                      {formatPrice(item.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 border-t border-neutral-100 pt-3 text-center">
            <Link
              href={
                query.trim()
                  ? `/products?q=${encodeURIComponent(query.trim())}`
                  : "/products"
              }
              onClick={onClose}
              className="text-[13px] font-semibold text-[#0156FF] hover:underline"
            >
              {query.trim()
                ? `See all results for "${query.trim()}"`
                : "Browse Full Product Catalog"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
