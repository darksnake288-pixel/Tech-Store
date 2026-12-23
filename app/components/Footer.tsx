"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaChevronDown,
  FaFacebookSquare,
  FaInstagram,
} from "react-icons/fa";

const footerColumns = [
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/about" },
      { label: "About Zip", href: "/faq" },
      { label: "Privacy Policy", href: "/about" },
      { label: "Search", href: "/products" },
      { label: "Terms & Conditions", href: "/about" },
      { label: "Orders and Returns", href: "/account" },
      { label: "Contact Us", href: "/contact" },
      { label: "Advanced Search", href: "/products" },
      { label: "Newsletter Subscription", href: "#newsletter" },
    ],
  },
  {
    title: "PC Parts",
    links: [
      { label: "CPUs", href: "/pc-parts" },
      { label: "Add On Cards", href: "/pc-parts" },
      { label: "Hard Drives (Internal)", href: "/pc-parts" },
      { label: "Graphic Cards", href: "/pc-parts" },
      { label: "Keyboards / Mice", href: "/all-other-products" },
      { label: "Cases / Power Supplies / Cooling", href: "/pc-parts" },
      { label: "RAM (Memory)", href: "/pc-parts" },
      { label: "Software", href: "/all-other-products" },
      { label: "Speakers / Headsets", href: "/all-other-products" },
      { label: "Motherboards", href: "/pc-parts" },
    ],
  },
  {
    title: "Desktop PCs",
    links: [
      { label: "Custom PCs", href: "/desktop-pcs" },
      { label: "Servers", href: "/desktop-pcs" },
      { label: "MSI All-In-One PCs", href: "/desktop-pcs" },
      { label: "HP/Compaq PCs", href: "/desktop-pcs" },
      { label: "ASUS PCs", href: "/desktop-pcs" },
      { label: "Tecs PCs", href: "/desktop-pcs" },
    ],
  },
  {
    title: "Laptops",
    links: [
      { label: "Everyday Use Notebooks", href: "/laptops" },
      { label: "MSI Workstation Series", href: "/laptops" },
      { label: "MSI Prestige Series", href: "/laptops" },
      { label: "Tablets and Pads", href: "/all-other-products" },
      { label: "Netbooks", href: "/laptops" },
      { label: "Infinity Gaming Notebooks", href: "/laptops" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("submitting");
    setMessage("");
    setTimeout(() => {
      setStatus("success");
      setMessage("Thanks for subscribing! Watch your inbox for our latest offers.");
      setEmail("");
    }, 350);
  };

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <footer className="mt-auto w-full bg-[#020203] text-white">
      <div className="mx-auto w-full max-w-[1410px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        {/* Newsletter row */}
        <div
          id="newsletter"
          className="flex flex-col gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <h2 className="text-[28px] font-medium leading-tight sm:text-[34px] lg:text-[38px]">
              Sign Up To Our Newsletter.
            </h2>
            <p className="mt-2 text-[14px] font-light text-white/80 sm:text-[16px]">
              Be the first to hear about the latest offers.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            noValidate
            className="w-full max-w-[560px]"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Your Email"
                className="h-[50px] flex-1 rounded-[4px] border border-white/70 bg-transparent px-4 text-[14px] text-white placeholder:text-white/60 transition-colors focus:border-[#0156FF] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="h-[50px] min-w-[151px] shrink-0 cursor-pointer rounded-[50px] bg-[#0156FF] px-6 text-[14px] font-semibold text-white transition-all hover:bg-[#0043CC] active:scale-95 disabled:opacity-60"
              >
                {status === "submitting" ? "Subscribing…" : "Subscribe"}
              </button>
            </div>
            {status === "error" && (
              <p className="mt-2 text-[12px] text-[#F87171]" role="alert">
                {message}
              </p>
            )}
            {status === "success" && (
              <p className="mt-2 text-[12px] text-[#86EFAC]" role="status">
                {message}
              </p>
            )}
          </form>
        </div>

        {/* Sitemap columns */}
        <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {footerColumns.map((col) => {
            const isOpen = !!openSections[col.title];
            return (
              <div
                key={col.title}
                className="border-b border-white/15 pb-4 lg:border-b-0 lg:pb-0"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(col.title)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between text-left text-[14px] font-bold text-[#A2A6B0] lg:pointer-events-none lg:mb-4"
                >
                  <span>{col.title}</span>
                  <FaChevronDown
                    className={`h-3 w-3 transition-transform lg:hidden ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <ul
                  className={`mt-3 space-y-2 text-[13px] leading-[20px] lg:mt-0 lg:block ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/85 transition-colors hover:text-[#0156FF]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Address column */}
          <div className="pt-2 lg:pt-0">
            <h3 className="mb-4 text-[14px] font-bold text-[#A2A6B0]">Address</h3>
            <div className="space-y-2 text-[13px] leading-[21px] text-white/85">
              <p>Address: 1234 Street Adress City Address, 1234</p>
              <p>
                Phones:{" "}
                <a
                  href="tel:+0012345678"
                  className="text-[#01A4FF] hover:underline"
                >
                  (00) 1234 5678
                </a>
              </p>
              <p>We are open: Monday–Thursday: 9:00 AM – 5:30 PM</p>
              <p>Friday: 9:00 AM – 6:00 PM</p>
              <p>Saturday: 11:00 AM – 5:00 PM</p>
              <p>
                E-mail:{" "}
                <a
                  href="mailto:shop@email.com"
                  className="text-[#01A4FF] hover:underline"
                >
                  shop@email.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row">
          <div className="flex items-center gap-3 text-white/60">
            <a
              href="#"
              aria-label="Facebook"
              className="transition-colors hover:text-white"
            >
              <FaFacebookSquare className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="transition-colors hover:text-white"
            >
              <FaInstagram className="h-5 w-5" />
            </a>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 text-white/85"
            aria-label="Accepted payment methods"
          >
            <FaCcPaypal className="h-7 w-9" aria-label="PayPal" />
            <FaCcVisa className="h-7 w-9" aria-label="Visa" />
            <FaCcMastercard className="h-7 w-9" aria-label="Mastercard" />
            <FaCcDiscover className="h-7 w-9" aria-label="Discover" />
            <FaCcAmex className="h-7 w-9" aria-label="American Express" />
          </div>

          <p className="text-[12px] text-white/55">
            Copyright &copy; 2026 Tech Store Pty. Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
}
