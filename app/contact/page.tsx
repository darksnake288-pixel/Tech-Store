"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  FaCheckCircle,
  FaChevronRight,
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import ServiceHighlights from "../components/ServiceHighlights";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please provide your name and a valid email address.");
      return;
    }
    if (form.message.trim().length < 10) {
      setError("Please enter a short message (at least 10 characters).");
      return;
    }
    setError("");
    setSubmitted(true);
  };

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
          <span className="font-medium text-black">Contact Us</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <h1 className="text-[28px] font-semibold text-black sm:text-[32px]">
              Contact Us
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#666666]">
              We love hearing from you, our Tech Store customers. Send us a note
              and our team will get right back to you.
            </p>

            {submitted ? (
              <div className="animate-fade-in mt-8 rounded-lg border border-[#78A962]/40 bg-[#78A962]/10 p-8">
                <div className="flex items-center gap-3 text-[#467532]">
                  <FaCheckCircle className="h-6 w-6" />
                  <h2 className="text-[18px] font-semibold">
                    Message Received!
                  </h2>
                </div>
                <p className="mt-2 text-[14px] text-[#333333]">
                  Thanks for reaching out, {form.name}. Our showroom team will
                  reply to <strong>{form.email}</strong> within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="mt-5 h-10 cursor-pointer rounded-[50px] border-2 border-[#0156FF] px-6 text-[13px] font-semibold text-[#0156FF] hover:bg-[#0156FF] hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[13px] font-semibold text-black"
                    >
                      Your Name <span className="text-[#C94D3F]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="h-12 w-full rounded border border-[#CACDD8] px-4 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[13px] font-semibold text-black"
                    >
                      Your Email <span className="text-[#C94D3F]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="h-12 w-full rounded border border-[#CACDD8] px-4 text-[14px] focus:border-[#0156FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-[13px] font-semibold text-black"
                  >
                    Your Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Your Phone"
                    className="h-12 w-full rounded border border-[#CACDD8] px-4 text-[14px] focus:border-[#0156FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[13px] font-semibold text-black"
                  >
                    What&apos;s on your mind? <span className="text-[#C94D3F]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Jot us a note and we’ll get back to you as quickly as possible"
                    className="w-full rounded border border-[#CACDD8] px-4 py-3 text-[14px] focus:border-[#0156FF] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-[13px] font-medium text-[#C94D3F]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="h-[50px] min-w-[160px] cursor-pointer rounded-[50px] bg-[#0156FF] px-8 text-[14px] font-semibold text-white transition-all hover:bg-[#0043CC] active:scale-95"
                >
                  Submit
                </button>
              </form>
            )}
          </div>

          {/* Right Showroom Card */}
          <aside className="h-fit space-y-6 bg-[#F5F7FF] p-7 sm:p-8">
            <div className="flex items-start gap-3.5">
              <FaMapMarkerAlt className="mt-1 h-4 w-4 shrink-0 text-[#0156FF]" />
              <div>
                <h2 className="text-[15px] font-semibold text-black">Address:</h2>
                <p className="mt-1 text-[13px] text-[#333333]">
                  1234 Street Adress City Address, 1234
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <FaPhoneAlt className="mt-1 h-4 w-4 shrink-0 text-[#0156FF]" />
              <div>
                <h2 className="text-[15px] font-semibold text-black">Phone:</h2>
                <a
                  href="tel:+0012345678"
                  className="mt-1 block text-[13px] text-[#0156FF] hover:underline"
                >
                  (00) 1234 5678
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <FaClock className="mt-1 h-4 w-4 shrink-0 text-[#0156FF]" />
              <div>
                <h2 className="text-[15px] font-semibold text-black">
                  We are open:
                </h2>
                <ul className="mt-1 space-y-1 text-[13px] text-[#333333]">
                  <li>Monday – Thursday: 9:00 AM – 5:30 PM</li>
                  <li>Friday: 9:00 AM – 6:00 PM</li>
                  <li>Saturday: 11:00 AM – 5:00 PM</li>
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <FaEnvelope className="mt-1 h-4 w-4 shrink-0 text-[#0156FF]" />
              <div>
                <h2 className="text-[15px] font-semibold text-black">E-mail:</h2>
                <a
                  href="mailto:shop@email.com"
                  className="mt-1 block text-[13px] text-[#0156FF] hover:underline"
                >
                  shop@email.com
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <ServiceHighlights bgClass="bg-[#F5F7FF]" />
    </main>
  );
}
