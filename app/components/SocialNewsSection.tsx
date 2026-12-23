import Image from "next/image";
import Link from "next/link";
import { SOCIAL_POSTS } from "../data/products";

export default function SocialNewsSection() {
  return (
    <section className="mx-auto w-full max-w-[1410px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <h2 className="text-[22px] font-semibold text-black">
          Follow us on Instagram for News, Offers &amp; More
        </h2>
        <Link
          href="/products"
          className="text-[13px] font-medium text-[#0156FF] underline underline-offset-2 hover:text-[#0043CC]"
        >
          View All Featured Gear
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {SOCIAL_POSTS.map((post) => (
          <Link
            key={post.id}
            href={post.href}
            className="group flex flex-col overflow-hidden bg-white transition-shadow hover:shadow-md"
          >
            <div className="flex h-[150px] items-center justify-center overflow-hidden bg-[#0F172A]/5 p-4">
              <Image
                src={post.image}
                alt={post.caption.slice(0, 60)}
                width={150}
                height={150}
                className="h-[120px] w-[120px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-4 text-center">
              <p className="line-clamp-5 text-[12px] leading-[18px] text-[#333333]">
                {post.caption}
              </p>
              <span className="mt-auto pt-3 text-[10px] font-medium text-[#A2A6B0]">
                {post.date}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
