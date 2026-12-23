"use client";

import { useState, type FormEvent } from "react";
import { FaTimes } from "react-icons/fa";
import { TESTIMONIALS, type Testimonial } from "../data/products";
import Button_border from "./Button_border";

export default function TestimonialCarousel() {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [active, setActive] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [quote, setQuote] = useState("");
  const [error, setError] = useState("");

  const current = reviews[active];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || quote.trim().length < 12) {
      setError("Please add your name and a short review (at least 12 characters).");
      return;
    }
    const nextReview: Testimonial = {
      id: Date.now(),
      author: author.trim(),
      quote: quote.trim(),
      role: "Verified Customer",
    };
    setReviews((prev) => [nextReview, ...prev]);
    setActive(0);
    setAuthor("");
    setQuote("");
    setError("");
    setModalOpen(false);
  };

  return (
    <section className="mx-auto w-full max-w-[1410px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-[1160px] bg-[#F5F7FF] px-6 py-12 sm:px-14 lg:px-24 lg:py-14">
        <div
          key={current.id}
          className="animate-fade-in flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-7"
        >
          <span
            aria-hidden="true"
            className="select-none font-serif text-[72px] leading-[0.7] text-black sm:text-[92px]"
          >
            &lsquo;&lsquo;
          </span>
          <div className="flex-1">
            <blockquote className="text-[15px] leading-[26px] text-black sm:text-[18px] sm:leading-[30px]">
              {current.quote}
            </blockquote>
            <p className="mt-4 text-right text-[14px] font-medium text-black">
              &ndash; {current.author}
              <span className="ml-2 text-[12px] font-normal text-[#666666]">
                ({current.role})
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Button_border
            text="Leave Us A Review"
            onClick={() => setModalOpen(true)}
            className="min-w-[180px]"
          />

          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Customer testimonials"
          >
            {reviews.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active === idx}
                aria-label={`Review by ${item.author}`}
                onClick={() => setActive(idx)}
                className={`h-3 w-3 cursor-pointer rounded-full transition-colors ${
                  active === idx
                    ? "bg-[#0156FF]"
                    : "bg-[#CACDD8] hover:bg-[#A2A6B0]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {modalOpen && (
        <div
          className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Leave a review"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="animate-slide-up w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-black">
                Leave Us A Review
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-neutral-100"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-[13px] text-[#666666]">
              Share your experience with Tech Store.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="review-author"
                  className="mb-1.5 block text-[13px] font-semibold text-black"
                >
                  Your Name
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  className="h-11 w-full rounded border border-[#CACDD8] px-3.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="review-quote"
                  className="mb-1.5 block text-[13px] font-semibold text-black"
                >
                  Your Review
                </label>
                <textarea
                  id="review-quote"
                  rows={4}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Tell us about your order, build quality, or showroom support…"
                  className="w-full rounded border border-[#CACDD8] px-3.5 py-2.5 text-[14px] focus:border-[#0156FF] focus:outline-none"
                />
              </div>
              {error && (
                <p className="text-[12px] text-[#C94D3F]" role="alert">
                  {error}
                </p>
              )}
              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 cursor-pointer rounded-[50px] px-4 text-[13px] font-medium text-[#666666] hover:bg-neutral-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 cursor-pointer rounded-[50px] bg-[#0156FF] px-6 text-[13px] font-semibold text-white transition-colors hover:bg-[#0043CC]"
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
