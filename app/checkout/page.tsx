"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaChevronRight, FaLock } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export default function CheckoutPage() {
  const { items, subtotal, clearCart, isHydrated } = useCart();
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    postalCode: "",
    phone: "",
    shipping: "standard" as "standard" | "pickup",
    payment: "card" as "card" | "zip" | "paypal",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const shippingCost =
    items.length === 0 || form.shipping === "pickup" || subtotal >= 1000 ? 0 : 21;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + shippingCost + tax;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Valid email address is required.";
    }
    if (!form.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!form.street.trim()) nextErrors.street = "Street address is required.";
    if (!form.city.trim()) nextErrors.city = "City is required.";
    if (!form.postalCode.trim()) nextErrors.postalCode = "Postal code is required.";
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      const ref = `TS-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(ref);
      clearCart();
      setSubmitting(false);
    }, 600);
  };

  if (orderId) {
    return (
      <main className="mx-auto w-full max-w-[760px] px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#78A962]/15 text-[#78A962]">
          <FaCheckCircle className="h-9 w-9" />
        </div>
        <h1 className="mt-5 text-[30px] font-bold text-black">
          Order Confirmed!
        </h1>
        <p className="mt-2 text-[15px] text-[#666666]">
          Thank you, {form.firstName}. Your demo order{" "}
          <strong className="text-black">{orderId}</strong> has been placed. A
          confirmation email would be sent to <strong>{form.email}</strong>.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="inline-flex h-12 items-center justify-center rounded-[50px] bg-[#0156FF] px-7 text-[14px] font-semibold text-white hover:bg-[#0043CC]"
          >
            Continue Shopping
          </Link>
          <Link
            href="/account"
            className="inline-flex h-12 items-center justify-center rounded-[50px] border-2 border-[#0156FF] px-7 text-[14px] font-semibold text-[#0156FF] hover:bg-[#0156FF] hover:text-white"
          >
            View Account
          </Link>
        </div>
      </main>
    );
  }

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
          <Link href="/cart" className="hover:text-[#0156FF]">
            Cart
          </Link>
          <FaChevronRight className="h-2.5 w-2.5 text-[#0156FF]" />
          <span className="font-medium text-black">Checkout</span>
        </nav>

        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h1 className="text-[28px] font-semibold text-black sm:text-[32px]">
            Checkout
          </h1>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[#666666]">
            <FaLock className="h-3 w-3 text-[#78A962]" />
            Demo Checkout — No real payment is charged
          </span>
        </div>

        {!isHydrated ? (
          <div className="h-64 animate-pulse rounded bg-[#F5F7FF]" />
        ) : items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#CACDD8] bg-[#F5F7FF]/60 p-12 text-center">
            <p className="text-[16px] font-semibold text-black">
              Add items to your cart before checking out.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-11 items-center rounded-[50px] bg-[#0156FF] px-6 text-[13px] font-semibold text-white"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]"
          >
            {/* Left form */}
            <div className="space-y-8">
              <section>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  1. Shipping Address
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-email" className="mb-1.5 block text-[13px] font-semibold">
                      Email Address *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-first" className="mb-1.5 block text-[13px] font-semibold">
                      First Name *
                    </label>
                    <input
                      id="chk-first"
                      type="text"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-last" className="mb-1.5 block text-[13px] font-semibold">
                      Last Name *
                    </label>
                    <input
                      id="chk-last"
                      type="text"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.lastName}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-street" className="mb-1.5 block text-[13px] font-semibold">
                      Street Address *
                    </label>
                    <input
                      id="chk-street"
                      type="text"
                      value={form.street}
                      onChange={(e) => setForm({ ...form, street: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.street && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.street}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-city" className="mb-1.5 block text-[13px] font-semibold">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="chk-zip" className="mb-1.5 block text-[13px] font-semibold">
                      Postal Code *
                    </label>
                    <input
                      id="chk-zip"
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.postalCode}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="chk-phone" className="mb-1.5 block text-[13px] font-semibold">
                      Phone Number *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-[#C94D3F]">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  2. Shipping Method
                </h2>
                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center justify-between rounded border border-[#CACDD8] p-4 hover:border-[#0156FF]">
                    <span className="flex items-center gap-3 text-[14px]">
                      <input
                        type="radio"
                        name="ship-method"
                        checked={form.shipping === "standard"}
                        onChange={() => setForm({ ...form, shipping: "standard" })}
                        className="accent-[#0156FF]"
                      />
                      <span>
                        <strong className="block">Standard Insured Courier</strong>
                        <span className="text-[12px] text-[#666666]">
                          Estimated 2–5 business days
                        </span>
                      </span>
                    </span>
                    <span className="font-bold">
                      {subtotal >= 1000 ? "Free" : "$21.00"}
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center justify-between rounded border border-[#CACDD8] p-4 hover:border-[#0156FF]">
                    <span className="flex items-center gap-3 text-[14px]">
                      <input
                        type="radio"
                        name="ship-method"
                        checked={form.shipping === "pickup"}
                        onChange={() => setForm({ ...form, shipping: "pickup" })}
                        className="accent-[#0156FF]"
                      />
                      <span>
                        <strong className="block">Pickup From Showroom</strong>
                        <span className="text-[12px] text-[#666666]">
                          1234 Street Adress City Address, 1234
                        </span>
                      </span>
                    </span>
                    <span className="font-bold text-[#78A962]">Free</span>
                  </label>
                </div>
              </section>

              <section>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  3. Payment Method
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: "card", label: "Credit / Debit Card" },
                      { id: "zip", label: "Zip (6 mo 0% APR)" },
                      { id: "paypal", label: "PayPal" },
                    ] as const
                  ).map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setForm({ ...form, payment: method.id })}
                      className={`h-12 cursor-pointer rounded border-2 px-4 text-[13px] font-semibold transition-colors ${
                        form.payment === method.id
                          ? "border-[#0156FF] bg-[#F5F7FF] text-[#0156FF]"
                          : "border-[#CACDD8] text-[#333333] hover:border-[#A2A6B0]"
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Order Summary */}
            <aside className="h-fit bg-[#F5F7FF] p-6 sm:p-7">
              <h2 className="mb-4 text-[20px] font-semibold text-black">
                Order Summary
              </h2>
              <ul className="max-h-72 space-y-3 overflow-y-auto border-b border-[#CACDD8] pb-4">
                {items.map((item) => (
                  <li key={item.product.id} className="flex items-center gap-3">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={52}
                      height={52}
                      className="h-[52px] w-[52px] shrink-0 rounded bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-black">
                        {item.product.name}
                      </p>
                      <p className="text-[12px] text-[#666666]">
                        Qty {item.quantity}
                      </p>
                    </div>
                    <span className="shrink-0 text-[13px] font-semibold">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2 text-[13px]">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Shipping</dt>
                  <dd className="font-semibold">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Tax (10%)</dt>
                  <dd className="font-semibold">{formatPrice(tax)}</dd>
                </div>
                <div className="flex justify-between border-t border-[#CACDD8] pt-3 text-[16px] font-bold">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[50px] bg-[#0156FF] text-[14px] font-semibold text-white transition-colors hover:bg-[#0043CC] disabled:opacity-60"
              >
                {submitting ? "Placing Order…" : "Place Demo Order"}
              </button>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}
