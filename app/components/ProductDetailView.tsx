"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaChevronRight,
  FaHeart,
  FaMinus,
  FaPlus,
  FaRegHeart,
  FaShieldAlt,
  FaShoppingCart,
  FaTruck,
} from "react-icons/fa";
import {
  CATEGORY_MAP,
  formatPrice,
  type Product,
} from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard, { StarRating, StockStatus } from "./ProductCard";
import ServiceHighlights from "./ServiceHighlights";

export default function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [activeTab, setActiveTab] = useState<"about" | "details" | "specs">("about");
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colorOptions?.[0]?.name ?? ""
  );
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isInWishlist(product.id);
  const categoryMeta = CATEGORY_MAP[product.category];
  const images = product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <main className="bg-white">
      {/* Top sticky action bar (Figma PDP header) */}
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex w-full max-w-[1410px] flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 sm:gap-7">
            {(
              [
                { id: "about", label: "About Product" },
                { id: "details", label: "Details" },
                { id: "specs", label: "Specs" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer border-b-2 pb-1 text-[13px] font-semibold transition-colors sm:text-[14px] ${
                  activeTab === tab.id
                    ? "border-[#0156FF] text-black"
                    : "border-transparent text-[#666666] hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <p className="text-[13px] text-[#666666]">
              On Sale from{" "}
              <span className="text-[16px] font-bold text-black">
                {formatPrice(product.price * quantity)}
              </span>
            </p>
            <div className="flex h-10 items-center rounded bg-[#F5F7FF] px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#666666] hover:bg-white hover:text-black"
              >
                <FaMinus className="h-2.5 w-2.5" />
              </button>
              <span className="w-8 text-center text-[13px] font-semibold text-black">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#666666] hover:bg-white hover:text-black"
              >
                <FaPlus className="h-2.5 w-2.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product, quantity, selectedColor)}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[50px] bg-[#0156FF] px-6 text-[13px] font-semibold text-white transition-all hover:bg-[#0043CC] active:scale-95"
            >
              <FaShoppingCart className="h-3.5 w-3.5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Main split section */}
      <div className="mx-auto grid w-full max-w-[1410px] grid-cols-1 gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-12">
        {/* Left info column */}
        <div className="flex flex-col bg-[#F5F7FF] p-6 sm:p-10 lg:p-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-[12px] text-[#666666]"
          >
            <Link href="/" className="hover:text-[#0156FF]">
              Home
            </Link>
            <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
            <Link
              href={`/${product.category}`}
              className="hover:text-[#0156FF]"
            >
              {categoryMeta?.navLabel ?? product.category}
            </Link>
            <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
            <span className="text-black">{product.brand}</span>
          </nav>

          <h1 className="text-[24px] font-semibold leading-snug text-black sm:text-[30px]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <StarRating rating={product.rating} reviewsCount={product.reviewsCount} />
            <StockStatus inStock={product.inStock} />
            <span className="text-[12px] text-[#666666]">SKU: {product.sku}</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-[30px] font-bold text-black">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-[16px] text-[#666666] line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {/* Tab Content */}
          <div className="mt-6 animate-fade-in">
            {activeTab === "about" && (
              <div>
                <p className="text-[15px] leading-[26px] text-[#333333]">
                  {product.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-[#666666]">
                  <Image
                    src="/logos/primary.png"
                    width={64}
                    height={22}
                    alt="Zip pay"
                    className="h-[22px] w-auto object-contain"
                  />
                  <span className="h-4 w-[2px] bg-[#00AEB8]" aria-hidden="true" />
                  <span>
                    own it now, up to 6 months interest free from{" "}
                    <strong className="text-[#272560]">
                      {formatPrice(product.price / 6)}/mo
                    </strong>
                  </span>
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <ul className="space-y-2.5 text-[14px] leading-relaxed text-[#333333]">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0156FF]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "specs" && (
              <div className="overflow-hidden rounded border border-[#CACDD8] bg-white">
                <table className="w-full text-left text-[13px]">
                  <tbody className="divide-y divide-neutral-100">
                    {product.specs.map((spec) => (
                      <tr key={spec.label}>
                        <th className="w-2/5 bg-[#F5F7FF]/60 px-4 py-2.5 font-semibold text-black">
                          {spec.label}
                        </th>
                        <td className="px-4 py-2.5 text-[#333333]">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Color swatches */}
          {product.colorOptions && product.colorOptions.length > 0 && (
            <div className="mt-7">
              <p className="mb-2 text-[12px] font-semibold text-black">
                Finish: <span className="font-normal text-[#666666]">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colorOptions.map((opt) => (
                  <button
                    key={opt.name}
                    type="button"
                    aria-label={opt.name}
                    onClick={() => setSelectedColor(opt.name)}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 p-0.5 transition-all ${
                      selectedColor === opt.name
                        ? "border-[#0156FF] scale-105"
                        : "border-transparent hover:border-[#A2A6B0]"
                    }`}
                  >
                    <span
                      className="block h-full w-full rounded-full border border-black/15"
                      style={{ backgroundColor: opt.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => addToCart(product, quantity, selectedColor)}
              className="inline-flex h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[50px] bg-[#0156FF] px-6 text-[14px] font-semibold text-white transition-all hover:bg-[#0043CC] active:scale-95 sm:flex-none sm:min-w-[200px]"
            >
              <FaShoppingCart className="h-4 w-4" />
              Add To Cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={`inline-flex h-[48px] cursor-pointer items-center gap-2 rounded-[50px] border-2 px-5 text-[13px] font-semibold transition-colors ${
                wishlisted
                  ? "border-[#C94D3F] bg-[#C94D3F]/10 text-[#C94D3F]"
                  : "border-[#CACDD8] bg-white text-black hover:border-[#0156FF] hover:text-[#0156FF]"
              }`}
            >
              {wishlisted ? <FaHeart className="h-4 w-4" /> : <FaRegHeart className="h-4 w-4" />}
              {wishlisted ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 border-t border-[#CACDD8]/70 pt-5 text-[12px] text-[#666666]">
            <span className="inline-flex items-center gap-2">
              <FaTruck className="h-4 w-4 text-[#0156FF]" />
              Same-day dispatch on in-stock orders
            </span>
            <span className="inline-flex items-center gap-2">
              <FaShieldAlt className="h-4 w-4 text-[#0156FF]" />
              Showroom warranty &amp; support
            </span>
          </div>
        </div>

        {/* Right image gallery */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center rounded-lg border border-neutral-100 bg-white p-8">
            {product.badge && (
              <span
                className={`absolute left-4 top-4 rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white ${
                  product.badge === "SALE" || product.badge === "HOT"
                    ? "bg-[#C94D3F]"
                    : product.badge === "EX DISPLAY"
                    ? "bg-[#272560]"
                    : "bg-[#0156FF]"
                }`}
              >
                {product.badge}
              </span>
            )}
            <Image
              src={images[selectedImage] ?? product.image}
              alt={product.name}
              width={400}
              height={400}
              className="h-full max-h-[340px] w-full object-contain transition-all duration-300"
              priority
            />
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex items-center gap-3">
              {images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`flex h-[72px] w-[72px] cursor-pointer items-center justify-center rounded border-2 bg-white p-1.5 transition-all ${
                    selectedImage === idx
                      ? "border-[#0156FF]"
                      : "border-neutral-200 hover:border-[#A2A6B0]"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Outplay the Competition feature strip */}
      <section className="w-full bg-[#020203] py-14 text-white">
        <div className="mx-auto grid w-full max-w-[1410px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0156FF]">
              Performance Engineered
            </p>
            <h2 className="mt-2 text-[28px] font-semibold leading-tight sm:text-[36px]">
              Outplay the Competition
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-white/80">
              Every machine and component at Tech Store is inspected, tested for thermal
              headroom, and backed by certified showroom technicians ready to help you
              upgrade down the road.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {product.specs.slice(0, 3).map((spec) => (
              <div
                key={spec.label}
                className="rounded border border-white/15 bg-white/5 p-4"
              >
                <p className="text-[11px] uppercase tracking-wider text-[#A2A6B0]">
                  {spec.label}
                </p>
                <p className="mt-1.5 text-[14px] font-semibold text-white">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="mx-auto w-full max-w-[1410px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[22px] font-semibold text-black">
            Related Products
          </h2>
          <Link
            href={`/${product.category}`}
            className="text-[13px] font-medium text-[#0156FF] underline underline-offset-2"
          >
            View All in {categoryMeta?.navLabel}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
