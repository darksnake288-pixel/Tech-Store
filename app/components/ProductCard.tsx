"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaCheckCircle,
  FaHeart,
  FaPhoneAlt,
  FaRegHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { formatPrice, type Product } from "../data/products";
import { useCart } from "../context/CartContext";

export function StarRating({
  rating,
  reviewsCount,
  showCount = true,
}: {
  rating: number;
  reviewsCount?: number;
  showCount?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Rated ${rating} out of 5 stars${
        reviewsCount !== undefined ? `, ${reviewsCount} reviews` : ""
      }`}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <FaStar
            key={idx}
            className={`h-3 w-3 ${
              idx < rating ? "text-[#E9A426]" : "text-[#CACDD8]"
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      {showCount && reviewsCount !== undefined && (
        <span className="ml-1 text-[11px] text-[#A2A6B0]">
          Reviews ({reviewsCount})
        </span>
      )}
    </div>
  );
}

export function StockStatus({ inStock }: { inStock: boolean }) {
  if (inStock) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#78A962]">
        <FaCheckCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
        in stock
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#C94D3F]">
      <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#C94D3F] text-white">
        <FaPhoneAlt className="h-1.5 w-1.5" aria-hidden="true" />
      </span>
      check availability
    </span>
  );
}

export default function ProductCard({
  product,
  view = "grid",
}: {
  product: Product;
  view?: "grid" | "list";
}) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const wishlisted = isInWishlist(product.id);

  if (view === "list") {
    return (
      <article className="group flex flex-col gap-4 rounded-sm border border-neutral-100 bg-white p-4 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:p-5">
        <Link
          href={`/products/${product.slug}`}
          className="relative flex h-[160px] w-full shrink-0 items-center justify-center overflow-hidden bg-white sm:w-[190px]"
        >
          {product.badge && (
            <span
              className={`absolute left-2 top-2 z-10 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${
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
            src={product.image}
            alt={product.name}
            width={160}
            height={160}
            className="h-[145px] w-[145px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <StockStatus inStock={product.inStock} />
            <span className="text-[11px] font-medium text-[#A2A6B0]">
              SKU: {product.sku}
            </span>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 text-[15px] font-semibold leading-snug text-black transition-colors hover:text-[#0156FF]"
          >
            {product.name}
          </Link>
          <div className="mt-1.5">
            <StarRating rating={product.rating} reviewsCount={product.reviewsCount} />
          </div>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#666666]">
            {product.shortDescription}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              {product.oldPrice && (
                <span className="text-[13px] text-[#666666] line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              <span className="text-[20px] font-bold text-black">
                {formatPrice(product.price)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? "border-[#C94D3F] bg-[#C94D3F]/10 text-[#C94D3F]"
                    : "border-[#CACDD8] text-[#666666] hover:border-[#0156FF] hover:text-[#0156FF]"
                }`}
              >
                {wishlisted ? <FaHeart className="h-3.5 w-3.5" /> : <FaRegHeart className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[50px] border-2 border-[#0156FF] px-4 text-[13px] font-semibold text-[#0156FF] transition-all hover:bg-[#0156FF] hover:text-white active:scale-95"
              >
                <FaShoppingCart className="h-3.5 w-3.5" />
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col bg-white px-5 py-4 transition-all duration-200 hover:z-10 hover:shadow-[0_5px_20px_rgba(0,0,0,0.09)]">
      {/* Top row: stock status & wishlist */}
      <div className="flex items-center justify-between gap-2">
        <StockStatus inStock={product.inStock} />
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-all ${
            wishlisted
              ? "border-[#C94D3F] bg-[#C94D3F]/10 text-[#C94D3F] opacity-100"
              : "border-[#CACDD8] text-[#666666] opacity-100 hover:border-[#0156FF] hover:text-[#0156FF] lg:opacity-0 lg:group-hover:opacity-100"
          }`}
        >
          {wishlisted ? (
            <FaHeart className="h-3 w-3" />
          ) : (
            <FaRegHeart className="h-3 w-3" />
          )}
        </button>
      </div>

      {/* Product image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative my-3 flex h-[150px] items-center justify-center overflow-hidden"
      >
        {product.badge && (
          <span
            className={`absolute left-0 top-0 z-10 rounded-sm px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white ${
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
          src={product.image}
          alt={product.name}
          width={150}
          height={150}
          className="h-[146px] w-[146px] object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Rating */}
      <StarRating rating={product.rating} reviewsCount={product.reviewsCount} />

      {/* Title */}
      <Link
        href={`/products/${product.slug}`}
        className="mt-2 line-clamp-3 text-[13px] font-normal leading-[19px] text-black transition-colors hover:text-[#0156FF]"
      >
        {product.name}
      </Link>

      {/* Price & quick add */}
      <div className="mt-auto pt-3">
        {product.oldPrice ? (
          <p className="text-[13px] leading-tight text-[#666666] line-through">
            {formatPrice(product.oldPrice)}
          </p>
        ) : (
          <div className="h-[16px]" aria-hidden="true" />
        )}
        <p className="mt-0.5 text-[18px] font-semibold leading-tight text-black">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-3 flex h-[37px] w-full cursor-pointer items-center justify-center gap-2 rounded-[50px] border-2 border-[#0156FF] text-[13px] font-semibold text-[#0156FF] transition-all duration-150 hover:bg-[#0156FF] hover:text-white active:scale-95"
        >
          <FaShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
          Add To Cart
        </button>
      </div>
    </article>
  );
}
