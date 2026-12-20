"use client";

import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaFacebook, FaInstagram, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import Button_border from "./Button_border";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartLight } from "react-icons/pi";

const services = [
    {
        name: "laptops",
        href: "/laptops"
    },
    {
        name: "Desktop PCs",
        href: "/desktop-pcs"
    },
    {
        name: "Network Devices",
        href: "/network-devices"
    },
    {
        name: "Printers & Scanners",
        href: "/printers-scanners"
    },
    {
        name: "PC Parts",
        href: "/pc-parts"
    },
    {
        name: "All Other Products",
        href: "/all-other-products"
    },
    {
        name: "Repairs",
        href: "/repairs"
    }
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
                                              ? "text-[#0156FF] border-b-2 border-[#0156FF]"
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

    return (
        <nav className="w-full border-b border-neutral-200 bg-white">
            {/* Top announcement bar */}
            <div className="w-full bg-black">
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
                            className="text-white underline underline-offset-2 hover:text-[#A2A6B0]"
                        >
                            Contact Us
                        </Link>
                    </span>

                    {/* Call us & social icons */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <span className="hidden whitespace-nowrap text-[12px] font-semibold text-white sm:inline">
                            Call Us : (00) 12345678
                        </span>
                        <div className="flex flex-row items-center gap-2">
                            <Link href="#" aria-label="Facebook" className="text-white hover:text-[#A2A6B0]">
                                <FaFacebook className="h-[18px] w-[18px]" />
                            </Link>
                            <Link href="#" aria-label="Instagram" className="text-white hover:text-[#A2A6B0]">
                                <FaInstagram className="h-[18px] w-[18px]" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main navbar */}
            <div className="mx-auto flex h-16 w-full max-w-[1410px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-8 xl:h-[92px]">
                {/* Left: Logo + desktop links */}
                <div className="flex min-w-0 items-center gap-6 xl:gap-8">
                    <Link href="/" className="shrink-0">
                        <Image
                            src="/logos/1.png"
                            alt="logo"
                            width={34}
                            height={40}
                            className="h-[36px] w-[30px] object-contain sm:h-[40.05px] sm:w-[33.47px]"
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
                    <div className="hidden sm:block">
                        <Button_border text="Our Deals" />
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                        <button
                            type="button"
                            aria-label="Search"
                            className="cursor-pointer text-black hover:text-[#0156FF]"
                        >
                            <CiSearch className="h-[22px] w-[22px]" />
                        </button>

                        <Link
                            href="/cart"
                            aria-label="Shopping cart"
                            className="relative inline-flex items-center text-black hover:text-[#0156FF]"
                        >
                            <PiShoppingCartLight className="h-[22px] w-[22px]" />
                            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#0156FF] text-[10px] font-bold leading-none text-white">
                                2
                            </span>
                        </Link>

                        <Link href="/account" className="shrink-0">
                            <Image
                                src="/logos/Ellipse 8.png"
                                alt="Profile"
                                width={30}
                                height={30}
                                className="h-[30px] w-[30px] rounded-full object-cover"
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
            </div>

            {/* Mobile / tablet dropdown menu */}
            {isMenuOpen && (
                <div className="border-t border-neutral-200 bg-white px-4 pb-4 pt-2 sm:px-6 lg:px-8 xl:hidden">
                    <Suspense
                        fallback={
                            <ServiceLinksList
                                mobile
                                onNavigate={() => setIsMenuOpen(false)}
                            />
                        }
                    >
                        <ServiceLinks
                            mobile
                            onNavigate={() => setIsMenuOpen(false)}
                        />
                    </Suspense>

                    <div className="mt-3 flex flex-col gap-3 border-t border-neutral-200 pt-3 lg:hidden">
                        <div className="sm:hidden">
                            <Button_border text="Our Deals" />
                        </div>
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
                                <span className="sm:hidden">Call Us : (00) 12345678</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}