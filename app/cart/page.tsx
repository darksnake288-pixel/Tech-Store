"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaChevronRight,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import ServiceHighlights from "../components/ServiceHighlights";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart, isHydrated } =
    useCart();
  const [discountInput, setDiscountInput] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountMessage, setDiscountMessage] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "pickup">("standard");

  const shippingCost =
    items.length === 0 || shippingMethod === "pickup" || subtotal >= 1000 ? 0 : 21;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const discountAmount = Math.round(subtotal * appliedDiscount * 100) / 100;
  const orderTotal = Math.max(0, subtotal - discountAmount + shippingCost + tax);

  const handleApplyDiscount = () => {
    const code = discountInput.trim().toUpperCase();
    if (code === "TECH10" || code === "SAVE10") {
      setAppliedDiscount(0.1);
      setDiscountMessage("Code applied: 10% off your order subtotal.");
    } else if (!code) {
      setDiscountMessage("Enter a promo code (try TECH10).");
    } else {
      setAppliedDiscount(0);
      setDiscountMessage("Invalid code. Try TECH10 for 10% off.");
    }
  };

  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1410px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-[12px] text-[#666666]"
        >
          <Link href="/" className="hover:text-[#0156FF]">
            Home
          </Link>
          <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
          <span className="font-medium text-black">Shopping Cart</span>
        </nav>

        <h1 className="mb-8 text-[28px] font-semibold text-black sm:text-[32px]">
          Shopping Cart
        </h1>

        {!isHydrated ? (
          <div className="h-64 animate-pulse rounded bg-[#F5F7FF]" />
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CACDD8] bg-[#F5F7FF]/60 px-6 py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0156FF]/10 text-[#0156FF]">
              <FaShoppingCart className="h-7 w-7" />
            </div>
            <h2 className="text-[20px] font-semibold text-black">
              Your cart is currently empty
            </h2>
            <p className="mt-2 max-w-md text-[14px] text-[#666666]">
              Looks like you haven&apos;t added any laptops, builds, or accessories yet.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex h-[48px] items-center justify-center rounded-[50px] bg-[#0156FF] px-8 text-[14px] font-semibold text-white transition-colors hover:bg-[#0043CC]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
            {/* Items Table */}
            <div>
              <div className="hidden grid-cols-[1fr_110px_130px_110px_36px] gap-4 border-b border-neutral-200 pb-3 text-[13px] font-semibold text-black sm:grid">
                <span>Item</span>
                <span>Price</span>
                <span className="text-center">Qty</span>
                <span className="text-right">Subtotal</span>
                <span className="sr-only">Remove</span>
              </div>

              <ul className="divide-y divide-neutral-200">
                {items.map((item) => (
                  <li
                    key={item.product.id}
                    className="grid grid-cols-1 items-center gap-4 py-5 sm:grid-cols-[1fr_110px_130px_110px_36px]"
                  >
                    <div className="flex items-start gap-4">
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="shrink-0 rounded border border-neutral-100 bg-white p-2"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          width={84}
                          height={84}
                          className="h-[80px] w-[80px] object-contain"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="text-[14px] font-medium leading-snug text-black hover:text-[#0156FF]"
                        >
                          {item.product.name}
                        </Link>
                        {item.selectedColor && (
                          <p className="mt-1 text-[12px] text-[#666666]">
                            Finish: {item.selectedColor}
                          </p>
                        )}
                        <p className="mt-0.5 text-[11px] text-[#A2A6B0]">
                          SKU: {item.product.sku}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[14px] font-semibold text-black sm:block">
                      <span className="text-[12px] font-normal text-[#666666] sm:hidden">
                        Price
                      </span>
                      {formatPrice(item.product.price)}
                    </div>

                    <div className="flex items-center justify-between sm:justify-center">
                      <span className="text-[12px] text-[#666666] sm:hidden">Qty</span>
                      <div className="flex h-10 items-center rounded bg-[#F5F7FF] px-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-white"
                        >
                          <FaMinus className="h-2.5 w-2.5" />
                        </button>
                        <span className="w-8 text-center text-[13px] font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded hover:bg-white"
                        >
                          <FaPlus className="h-2.5 w-2.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[15px] font-bold text-black sm:block sm:text-right">
                      <span className="text-[12px] font-normal text-[#666666] sm:hidden">
                        Subtotal
                      </span>
                      {formatPrice(item.product.price * item.quantity)}
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#CACDD8] text-[#666666] transition-colors hover:border-[#C94D3F] hover:text-[#C94D3F]"
                      >
                        <FaTimes className="h-3 w-3" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/products"
                  className="inline-flex h-10 items-center justify-center rounded-[50px] border-2 border-[#A2A6B0] px-6 text-[13px] font-semibold text-[#666666] transition-colors hover:border-black hover:text-black"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[50px] bg-black px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#333333]"
                >
                  Clear Shopping Cart
                </button>
              </div>
            </div>

            {/* Summary Panel */}
            <aside className="h-fit bg-[#F5F7FF] p-6 sm:p-7">
              <h2 className="text-[22px] font-semibold text-black">Summary</h2>

              {/* Shipping method */}
              <div className="mt-5 space-y-2 border-b border-[#CACDD8] pb-5">
                <p className="text-[13px] font-semibold text-black">
                  Delivery Method
                </p>
                <label className="flex cursor-pointer items-center justify-between rounded bg-white px-3 py-2.5 text-[13px]">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="accent-[#0156FF]"
                    />
                    Standard Courier
                  </span>
                  <span className="font-semibold">
                    {subtotal >= 1000 ? "Free" : "$21.00"}
                  </span>
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded bg-white px-3 py-2.5 text-[13px]">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "pickup"}
                      onChange={() => setShippingMethod("pickup")}
                      className="accent-[#0156FF]"
                    />
                    Showroom Pickup
                  </span>
                  <span className="font-semibold text-[#78A962]">Free</span>
                </label>
                {subtotal < 1000 && shippingMethod === "standard" && (
                  <p className="text-[11px] text-[#666666]">
                    Add {formatPrice(1000 - subtotal)} more for free standard shipping.
                  </p>
                )}
              </div>

              {/* Discount code */}
              <div className="mt-5 border-b border-[#CACDD8] pb-5">
                <label
                  htmlFor="discount-code"
                  className="mb-2 block text-[13px] font-semibold text-black"
                >
                  Apply Discount Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="discount-code"
                    type="text"
                    value={discountInput}
                    onChange={(e) => setDiscountInput(e.target.value)}
                    placeholder="Enter code (TECH10)"
                    className="h-10 min-w-0 flex-1 rounded border border-[#CACDD8] bg-white px-3 text-[13px] focus:border-[#0156FF] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyDiscount}
                    className="h-10 shrink-0 cursor-pointer rounded-[50px] border-2 border-[#0156FF] px-4 text-[12px] font-semibold text-[#0156FF] transition-colors hover:bg-[#0156FF] hover:text-white"
                  >
                    Apply
                  </button>
                </div>
                {discountMessage && (
                  <p
                    className={`mt-1.5 text-[12px] ${
                      appliedDiscount > 0 ? "text-[#78A962]" : "text-[#C94D3F]"
                    }`}
                  >
                    {discountMessage}
                  </p>
                )}
              </div>

              {/* Totals */}
              <dl className="mt-5 space-y-2.5 text-[13px]">
                <div className="flex justify-between">
                  <dt className="font-semibold text-black">Subtotal</dt>
                  <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#78A962]">
                    <dt className="font-semibold">Discount (10%)</dt>
                    <dd className="font-semibold">-{formatPrice(discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="font-semibold text-black">Shipping</dt>
                  <dd className="font-semibold">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="font-semibold text-black">Estimated Tax (10%)</dt>
                  <dd className="font-semibold">{formatPrice(tax)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#CACDD8] pt-3 text-[16px]">
                  <dt className="font-bold text-black">Order Total</dt>
                  <dd className="font-bold text-black">{formatPrice(orderTotal)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-6 flex h-[48px] w-full items-center justify-center rounded-[50px] bg-[#0156FF] text-[14px] font-semibold text-white transition-colors hover:bg-[#0043CC]"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2.5 text-[11px] text-[#666666]">
                <Image
                  src="/logos/primary.png"
                  width={54}
                  height={19}
                  alt="Zip pay"
                  className="h-[19px] w-auto object-contain"
                />
                <span className="h-3.5 w-[2px] bg-[#00AEB8]" aria-hidden="true" />
                <span>
                  up to 6 months interest free from {formatPrice(orderTotal / 6)}/mo
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
