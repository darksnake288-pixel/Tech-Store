"use client";

import { useState } from "react";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import ServiceHighlights from "../components/ServiceHighlights";

type TabKey = "dashboard" | "orders" | "wishlist" | "addresses" | "newsletter";

const sidebarTabs: { id: TabKey; label: string }[] = [
  { id: "dashboard", label: "Account Dashboard" },
  { id: "orders", label: "My Orders" },
  { id: "wishlist", label: "My Wish List" },
  { id: "addresses", label: "Address Book" },
  { id: "newsletter", label: "Newsletter Subscriptions" },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const { wishlistIds } = useCart();
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(true);

  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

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
          <span className="font-medium text-black">My Account</span>
        </nav>

        <h1 className="mb-8 text-[28px] font-semibold text-black sm:text-[32px]">
          My Dashboard
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-5">
            <nav className="bg-[#F5F7FF] p-3">
              <ul className="space-y-1">
                {sidebarTabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full cursor-pointer rounded px-4 py-2.5 text-left text-[14px] transition-colors ${
                        activeTab === tab.id
                          ? "border-l-4 border-[#0156FF] bg-white font-semibold text-black"
                          : "text-[#666666] hover:bg-white/60 hover:text-black"
                      }`}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-[#F5F7FF] p-5 text-center">
              <h2 className="text-[14px] font-bold text-black">My Wish List</h2>
              <p className="mt-2 text-[13px] text-[#666666]">
                {wishlistedProducts.length === 0
                  ? "You have no items in your wish list."
                  : `${wishlistedProducts.length} saved item${
                      wishlistedProducts.length === 1 ? "" : "s"
                    }.`}
              </p>
              {wishlistedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab("wishlist")}
                  className="mt-3 cursor-pointer text-[12px] font-semibold text-[#0156FF] underline"
                >
                  View Wish List
                </button>
              )}
            </div>
          </aside>

          {/* Content */}
          <div className="animate-fade-in">
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                <section>
                  <h2 className="border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                    Account Information
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded border border-neutral-200 p-5">
                      <h3 className="text-[15px] font-semibold text-black">
                        Contact Information
                      </h3>
                      <p className="mt-2 text-[14px] text-[#666666]">
                        Alex Driver
                        <br />
                        alex.driver@email.com
                      </p>
                    </div>
                    <div className="rounded border border-neutral-200 p-5">
                      <h3 className="text-[15px] font-semibold text-black">
                        Newsletters
                      </h3>
                      <p className="mt-2 text-[14px] text-[#666666]">
                        {newsletterSubscribed
                          ? "You are subscribed to General Subscription."
                          : "You are not subscribed to our newsletter."}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab("newsletter")}
                        className="mt-3 cursor-pointer text-[13px] font-medium text-[#0156FF] underline"
                      >
                        Edit Preferences
                      </button>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                    Address Book
                  </h2>
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded border border-neutral-200 p-5">
                      <h3 className="text-[15px] font-semibold text-black">
                        Default Billing Address
                      </h3>
                      <p className="mt-2 text-[14px] text-[#666666]">
                        1234 Street Adress
                        <br />
                        City Address, 1234
                      </p>
                    </div>
                    <div className="rounded border border-neutral-200 p-5">
                      <h3 className="text-[15px] font-semibold text-black">
                        Default Shipping Address
                      </h3>
                      <p className="mt-2 text-[14px] text-[#666666]">
                        You have not set a separate shipping address.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  My Orders
                </h2>
                <div className="overflow-x-auto rounded border border-neutral-200">
                  <table className="w-full min-w-[520px] text-left text-[13px]">
                    <thead className="bg-[#F5F7FF] text-black">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Order #</th>
                        <th className="px-4 py-3 font-semibold">Date</th>
                        <th className="px-4 py-3 font-semibold">Total</th>
                        <th className="px-4 py-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-[#0156FF]">
                          TS-482910
                        </td>
                        <td className="px-4 py-3 text-[#666666]">12/08/2026</td>
                        <td className="px-4 py-3 font-semibold">$1,699.00</td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-[#78A962]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#467532]">
                            Delivered
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  My Wish List ({wishlistedProducts.length})
                </h2>
                {wishlistedProducts.length === 0 ? (
                  <div className="rounded border border-dashed border-[#CACDD8] bg-[#F5F7FF]/50 p-12 text-center">
                    <p className="text-[15px] font-medium text-black">
                      No saved products yet.
                    </p>
                    <Link
                      href="/products"
                      className="mt-4 inline-flex h-10 items-center rounded-[50px] bg-[#0156FF] px-6 text-[13px] font-semibold text-white"
                    >
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {wishlistedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  Address Book
                </h2>
                <div className="rounded border border-neutral-200 p-6 text-[14px] text-[#333333]">
                  <p className="font-semibold text-black">Primary Showroom Pickup / Billing</p>
                  <p className="mt-1 text-[#666666]">
                    1234 Street Adress, City Address, 1234
                    <br />
                    Phone: (00) 1234 5678
                  </p>
                </div>
              </div>
            )}

            {activeTab === "newsletter" && (
              <div>
                <h2 className="mb-4 border-b border-neutral-200 pb-2 text-[18px] font-semibold text-black">
                  Newsletter Subscriptions
                </h2>
                <label className="flex cursor-pointer items-center gap-3 rounded border border-neutral-200 p-5">
                  <input
                    type="checkbox"
                    checked={newsletterSubscribed}
                    onChange={(e) => setNewsletterSubscribed(e.target.checked)}
                    className="h-4 w-4 accent-[#0156FF]"
                  />
                  <span className="text-[14px] text-black">
                    General Subscription — Product launches, EOFY sales, and custom build guides
                  </span>
                </label>
              </div>
            )}
          </div>
        </div>
      </div>
      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
