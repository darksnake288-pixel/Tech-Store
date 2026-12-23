"use client";

import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import Button_border from "./Button_border";
import SearchOverlay from "./SearchOverlay";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartLight } from "react-icons/pi";
import { useCart } from "../context/CartContext";

const services = [
  { name: "Laptops", href: "/laptops" },
  { name: "Desktop PCs", href: "/desktop-pcs" },
  { name: "Network Devices", href: "/network-devices" },
  { name: "Printers & Scanners", href: "/printers-scanners" },
  { name: "PC Parts", href: "/pc-parts" },
  { name: "All Other Products", href: "/all-other-products" },
  { name: "Repairs", href: "/repairs" },
];

function ServiceLinksList({
  pathname,
  mobile = false,
  onNavigate,
}: {
  pathname?: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <ul
      className={
        mobile
          ? "flex flex-col gap-1 py-2"
          : "flex flex-row items-center gap-4 2xl:gap-6"
      }
    >
      {services.map((service) => {
        const isActive =
          pathname === service.href ||
          pathname?.startsWith(`${service.href}/`) === true;
        return (
          <li key={service.name}>
            <Link
              href={service.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={
                mobile
                  ? `block rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#0156FF]/10 text-[#0156FF]"
                        : "text-black hover:bg-neutral-100 hover:text-[#0156FF]"
                    }`
                  : `whitespace-nowrap pb-1 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border-b-2 border-[#0156FF] text-[#0156FF]"
                        : "text-black hover:text-[#0156FF]"
                    }`
              }
            >
              {service.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ServiceLinks({
  mobile = false,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <ServiceLinksList
      pathname={pathname}
      mobile={mobile}
      onNavigate={onNavigate}
    />
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems, isHydrated } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white">
      {/* Top announcement bar */}
      <div className="w-full bg-[#020203]">
        <div className="mx-auto flex h-11 w-full max-w-[1410px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Date and hours */}
          <span className="flex items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-[#A2A6B0]">
            Mon-Thu:<span className="text-white">9:00 AM - 5:30 PM</span>
          </span>

          {/* Showroom address (desktop) */}
          <span className="hidden items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-[#A2A6B0] lg:flex">
            Visit our showroom in 1234 Street Adress City Adress,1234{" "}
            <Link
              href="/contact"
              className="text-white underline underline-offset-2 transition-colors hover:text-[#A2A6B0]"
            >
              Contact Us
            </Link>
          </span>

          {/* Call us & social icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="tel:+0012345678"
              className="hidden whitespace-nowrap text-[12px] font-semibold text-white transition-colors hover:text-[#A2A6B0] sm:inline"
            >
              Call Us: (00) 1234 5678
            </a>
            <div className="flex flex-row items-center gap-2">
              <Link
                href="#"
                aria-label="Facebook"
                className="text-white transition-colors hover:text-[#A2A6B0]"
              >
                <FaFacebook className="h-[18px] w-[18px]" />
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="text-white transition-colors hover:text-[#A2A6B0]"
              >
                <FaInstagram className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-[1410px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-8 xl:h-[92px]"
      >
        {/* Left: Logo + desktop links */}
        <div className="flex min-w-0 items-center gap-6 xl:gap-8">
          <Link href="/" className="shrink-0" aria-label="Tech Store Home">
            <Image
              src="/logos/1.png"
              alt="Tech Store logo"
              width={34}
              height={41}
              className="h-[36px] w-[30px] object-contain sm:h-[40px] sm:w-[34px]"
            />
          </Link>

          <div className="hidden xl:block">
            <Suspense fallback={<ServiceLinksList />}>
              <ServiceLinks />
            </Suspense>
          </div>
        </div>

        {/* Right: CTA, icons, profile, mobile menu button */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4 lg:gap-5">
          <Link href="/products?deals=true" className="hidden sm:block">
            <Button_border text="Our Deals" />
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="cursor-pointer rounded-full p-1 text-black transition-colors hover:bg-[#F5F7FF] hover:text-[#0156FF]"
            >
              <CiSearch className="h-[22px] w-[22px]" />
            </button>

            <Link
              href="/cart"
              aria-label={`Shopping cart with ${isHydrated ? totalItems : 0} items`}
              className="relative inline-flex items-center rounded-full p-1 text-black transition-colors hover:bg-[#F5F7FF] hover:text-[#0156FF]"
            >
              <PiShoppingCartLight className="h-[22px] w-[22px]" />
              {isHydrated && totalItems > 0 && (
                <span className="animate-fade-in absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#0156FF] px-1 text-[10px] font-bold leading-none text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="My account"
              className="shrink-0 rounded-full ring-2 ring-transparent transition-all hover:ring-[#0156FF]"
            >
              <Image
                src="/logos/Ellipse 8.png"
                alt="Profile"
                width={32}
                height={32}
                className="h-[32px] w-[32px] rounded-full object-cover"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-black hover:bg-neutral-100 xl:hidden"
          >
            {isMenuOpen ? (
              <FaTimes className="h-5 w-5" />
            ) : (
              <FaBars className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile / tablet dropdown menu */}
      {isMenuOpen && (
        <div className="animate-fade-in border-t border-neutral-200 bg-white px-4 pb-4 pt-2 sm:px-6 lg:px-8 xl:hidden">
          <Suspense
            fallback={
              <ServiceLinksList
                mobile
                onNavigate={() => setIsMenuOpen(false)}
              />
            }
          >
            <ServiceLinks mobile onNavigate={() => setIsMenuOpen(false)} />
          </Suspense>

          <div className="mt-3 flex flex-col gap-3 border-t border-neutral-200 pt-3 lg:hidden">
            <Link
              href="/products?deals=true"
              onClick={() => setIsMenuOpen(false)}
              className="sm:hidden"
            >
              <Button_border text="Our Deals" />
            </Link>
            <div className="flex flex-col gap-1 text-[12px] font-semibold text-[#666666]">
              <span>Visit our showroom in 1234 Street Adress City Adress,1234</span>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#0156FF] underline underline-offset-2"
                >
                  Contact Us
                </Link>
                <a href="tel:+0012345678" className="sm:hidden">
                  Call Us: (00) 1234 5678
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <SearchOverlay open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
}
