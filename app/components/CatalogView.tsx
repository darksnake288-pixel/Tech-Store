"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FaChevronRight,
  FaFilter,
  FaList,
  FaSearch,
  FaTh,
  FaTimes,
} from "react-icons/fa";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  type CategoryMeta,
  type CategorySlug,
} from "../data/products";
import ProductCard from "./ProductCard";
import ServiceHighlights from "./ServiceHighlights";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "name";

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-500", label: "Under $500", min: 0, max: 500 },
  { id: "500-1000", label: "$500 - $1,000", min: 500, max: 1000 },
  { id: "1000-2000", label: "$1,000 - $2,000", min: 1000, max: 2000 },
  { id: "over-2000", label: "$2,000 & Above", min: 2000, max: Infinity },
];

export default function CatalogView({
  initialCategory,
  categoryMeta,
}: {
  initialCategory?: CategorySlug;
  categoryMeta?: CategoryMeta;
}) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialBrand = searchParams.get("brand");
  const initialDeals = searchParams.get("deals") === "true";

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    initialCategory ?? "all"
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrand ? [initialBrand.toLowerCase()] : []
  );
  const [priceRangeId, setPriceRangeId] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(initialDeals);
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortOption>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleBrand = (brandName: string) => {
    const key = brandName.toLowerCase();
    setSelectedBrands((prev) =>
      prev.includes(key) ? prev.filter((b) => b !== key) : [...prev, key]
    );
  };

  const clearFilters = () => {
    if (!initialCategory) setSelectedCategory("all");
    setSelectedBrands([]);
    setPriceRangeId("all");
    setInStockOnly(false);
    setDealsOnly(false);
    setQuery("");
    setSort("featured");
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0];

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (
        selectedBrands.length > 0 &&
        !selectedBrands.includes(p.brand.toLowerCase())
      ) {
        return false;
      }
      if (p.price < range.min || p.price > range.max) return false;
      if (inStockOnly && !p.inStock) return false;
      if (dealsOnly && !p.oldPrice && p.badge !== "SALE" && p.badge !== "EX DISPLAY") {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q) &&
        !p.sku.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return a.id - b.id;
      }
    });
  }, [selectedCategory, selectedBrands, priceRangeId, inStockOnly, dealsOnly, query, sort]);

  const activeFilterCount =
    selectedBrands.length +
    (priceRangeId !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (dealsOnly ? 1 : 0) +
    (query.trim() ? 1 : 0) +
    (!initialCategory && selectedCategory !== "all" ? 1 : 0);

  const pageTitle = categoryMeta
    ? categoryMeta.title
    : dealsOnly
    ? "Our Deals & Special Offers"
    : "All Products";

  const pageSubtitle = categoryMeta
    ? categoryMeta.description
    : dealsOnly
    ? "Limited-time savings on MSI gaming laptops, custom towers, monitors, and ex-display units."
    : "Explore our complete lineup of laptops, desktop PCs, components, networking, printers, and showroom repair services.";

  const FilterPanel = (
    <div className="space-y-6 bg-[#F5F7FF] p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-black">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearFilters}
            className="cursor-pointer rounded-[50px] border border-[#A2A6B0] px-3 py-1 text-[11px] font-semibold text-[#666666] transition-colors hover:border-[#0156FF] hover:text-[#0156FF]"
          >
            Clear Filter ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category */}
      {!initialCategory && (
        <div className="border-t border-[#CACDD8]/70 pt-4">
          <h3 className="mb-3 text-[13px] font-bold text-black">Category</h3>
          <ul className="space-y-1.5 text-[13px]">
            <li>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#0156FF] font-semibold text-white"
                    : "text-[#333333] hover:bg-white"
                }`}
              >
                <span>All Categories</span>
                <span className="text-[11px] opacity-80">{PRODUCTS.length}</span>
              </button>
            </li>
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
              return (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left transition-colors ${
                      selectedCategory === cat.slug
                        ? "bg-[#0156FF] font-semibold text-white"
                        : "text-[#333333] hover:bg-white"
                    }`}
                  >
                    <span>{cat.navLabel}</span>
                    <span className="text-[11px] opacity-80">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Price */}
      <div className="border-t border-[#CACDD8]/70 pt-4">
        <h3 className="mb-3 text-[13px] font-bold text-black">Price</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#333333]"
            >
              <input
                type="radio"
                name="price-range"
                checked={priceRangeId === range.id}
                onChange={() => setPriceRangeId(range.id)}
                className="h-4 w-4 accent-[#0156FF]"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="border-t border-[#CACDD8]/70 pt-4">
        <h3 className="mb-3 text-[13px] font-bold text-black">Brands</h3>
        <div className="space-y-2">
          {BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand.name.toLowerCase());
            return (
              <label
                key={brand.slug}
                className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#333333]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand.name)}
                  className="h-4 w-4 rounded accent-[#0156FF]"
                />
                <span>{brand.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Availability & Deals */}
      <div className="space-y-2.5 border-t border-[#CACDD8]/70 pt-4">
        <h3 className="mb-1 text-[13px] font-bold text-black">Status</h3>
        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#333333]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-[#0156FF]"
          />
          <span>In Stock Only</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#333333]">
          <input
            type="checkbox"
            checked={dealsOnly}
            onChange={(e) => setDealsOnly(e.target.checked)}
            className="h-4 w-4 rounded accent-[#0156FF]"
          />
          <span>On Sale / Ex Display</span>
        </label>
      </div>
    </div>
  );

  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1410px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[12px] text-[#666666]">
          <Link href="/" className="hover:text-[#0156FF]">
            Home
          </Link>
          <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
          <span className="font-medium text-black">{pageTitle}</span>
        </nav>

        {/* Page Header */}
        <div
          className="mb-6 rounded-sm px-6 py-7 text-white sm:px-8"
          style={{
            background: `linear-gradient(120deg, ${
              categoryMeta?.accent ?? "#0156FF"
            } 0%, #0A0F1E 75%)`,
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
            {categoryMeta?.bannerSubtitle ?? "Tech Store Catalog"}
          </p>
          <h1 className="mt-1.5 text-[26px] font-bold sm:text-[32px]">
            {pageTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-white/85 sm:text-[14px]">
            {pageSubtitle}
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[248px_1fr]">
          {/* Desktop filter sidebar */}
          <aside className="hidden lg:block">{FilterPanel}</aside>

          {/* Main content */}
          <div className="min-w-0">
            {/* Toolbar */}
            <div className="mb-5 flex flex-col gap-3 border-b border-neutral-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded border border-[#CACDD8] px-3.5 text-[13px] font-semibold text-black hover:border-[#0156FF] lg:hidden"
                >
                  <FaFilter className="h-3.5 w-3.5 text-[#0156FF]" />
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
                </button>
                <p className="text-[13px] text-[#666666]">
                  Items{" "}
                  <span className="font-semibold text-black">
                    {filteredProducts.length}
                  </span>{" "}
                  of {PRODUCTS.length}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Inline search */}
                <div className="relative flex-1 sm:w-[210px] sm:flex-none">
                  <FaSearch className="pointer-events-none absolute left-3 top-1/2 h-3 w-3 -translate-y-1/2 text-[#A2A6B0]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter results…"
                    className="h-10 w-full rounded border border-[#CACDD8] bg-white pl-8 pr-3 text-[13px] focus:border-[#0156FF] focus:outline-none"
                  />
                </div>

                {/* Sort select */}
                <label className="flex items-center gap-2 text-[12px] text-[#666666]">
                  <span className="hidden sm:inline">Sort By:</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="h-10 rounded border border-[#CACDD8] bg-white px-3 text-[13px] font-medium text-black focus:border-[#0156FF] focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </label>

                {/* View switcher */}
                <div className="flex overflow-hidden rounded border border-[#CACDD8]">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center transition-colors ${
                      view === "grid"
                        ? "bg-[#0156FF] text-white"
                        : "bg-white text-[#666666] hover:bg-neutral-50"
                    }`}
                  >
                    <FaTh className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    aria-label="List view"
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center transition-colors ${
                      view === "list"
                        ? "bg-[#0156FF] text-white"
                        : "bg-white text-[#666666] hover:bg-neutral-50"
                    }`}
                  >
                    <FaList className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {selectedBrands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleBrand(b)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CACDD8] bg-white px-3 py-1 text-[12px] font-medium uppercase text-black hover:border-[#0156FF]"
                  >
                    {b}
                    <FaTimes className="h-2.5 w-2.5 text-[#C94D3F]" />
                  </button>
                ))}
                {dealsOnly && (
                  <button
                    type="button"
                    onClick={() => setDealsOnly(false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CACDD8] bg-white px-3 py-1 text-[12px] font-medium text-black hover:border-[#0156FF]"
                  >
                    Deals Only
                    <FaTimes className="h-2.5 w-2.5 text-[#C94D3F]" />
                  </button>
                )}
                {inStockOnly && (
                  <button
                    type="button"
                    onClick={() => setInStockOnly(false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CACDD8] bg-white px-3 py-1 text-[12px] font-medium text-black hover:border-[#0156FF]"
                  >
                    In Stock
                    <FaTimes className="h-2.5 w-2.5 text-[#C94D3F]" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-1 cursor-pointer text-[12px] font-semibold text-[#0156FF] hover:underline"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Results */}
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CACDD8] bg-[#F5F7FF]/50 px-6 py-16 text-center">
                <p className="text-[18px] font-semibold text-black">
                  No matching products found
                </p>
                <p className="mt-2 max-w-md text-[13px] text-[#666666]">
                  Try adjusting your search keywords, price range, or brand filters to see more gear.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 h-10 cursor-pointer rounded-[50px] bg-[#0156FF] px-6 text-[13px] font-semibold text-white hover:bg-[#0043CC]"
                >
                  Reset Filters
                </button>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} view="grid" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} view="list" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex bg-black/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="h-full w-full max-w-[320px] overflow-y-auto bg-[#F5F7FF] p-2 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 pt-3">
              <span className="text-[15px] font-bold text-black">Filter Gear</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </div>
            {FilterPanel}
            <div className="sticky bottom-0 bg-[#F5F7FF] p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-11 w-full cursor-pointer rounded-[50px] bg-[#0156FF] text-[14px] font-semibold text-white"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}

      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
