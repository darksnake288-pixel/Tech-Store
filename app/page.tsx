import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "./components/HeroCarousel";
import ProductCard from "./components/ProductCard";
import CategoryShowcaseRow from "./components/CategoryShowcaseRow";
import BrandLogos from "./components/BrandLogos";
import SocialNewsSection from "./components/SocialNewsSection";
import TestimonialCarousel from "./components/TestimonialCarousel";
import ServiceHighlights from "./components/ServiceHighlights";
import { PRODUCTS } from "./data/products";

export default function Page() {
  const newProducts = PRODUCTS.filter((p) => p.showcaseGroup === "new");
  const customBuilds = PRODUCTS.filter((p) => p.showcaseGroup === "custom-builds");
  const msiLaptops = PRODUCTS.filter((p) => p.showcaseGroup === "msi-laptops");
  const desktops = [
    ...PRODUCTS.filter((p) => p.showcaseGroup === "desktops"),
    ...PRODUCTS.filter((p) => p.id === 2 || p.id === 3),
  ];
  const monitors = PRODUCTS.filter((p) => p.showcaseGroup === "monitors");

  return (
    <main className="flex flex-col bg-white">
      {/* 1. Hero banner carousel */}
      <HeroCarousel />

      {/* 2. New Products */}
      <section className="mx-auto w-full max-w-[1410px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h1 className="text-[22px] font-semibold text-black">New Products</h1>
          <Link
            href="/products"
            className="whitespace-nowrap text-[13px] font-medium text-[#0156FF] underline underline-offset-2 transition-colors hover:text-[#0043CC]"
          >
            See All New Products
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {newProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* 3. Zip financing banner */}
      <section className="mx-auto w-full max-w-[1410px] px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-3 bg-[#F5F7FF] px-5 py-5 text-center sm:flex-row sm:gap-4 sm:text-left">
          <Image
            src="/logos/primary.png"
            width={77}
            height={27}
            alt="Zip pay"
            className="h-[27px] w-[77px] shrink-0 object-contain"
          />
          <div
            className="hidden h-[23px] w-[2px] bg-[#00AEB8] sm:block"
            aria-hidden="true"
          />
          <p className="text-[16px] font-normal leading-[1.205] text-[#272560] sm:text-[18px]">
            <span className="font-semibold text-[#272560]">own</span> it now, up to 6
            months interest free{" "}
            <Link
              href="/faq"
              className="text-[14px] font-normal text-[#272560] underline underline-offset-2 transition-colors hover:text-[#0156FF]"
            >
              learn more
            </Link>
          </p>
        </div>
      </section>

      {/* 4. Custom Builds */}
      <CategoryShowcaseRow
        title="Custom Builds"
        ctaLabel="See All Products"
        ctaHref="/desktop-pcs"
        bannerImage="/Images/banners/custom-builds.png"
        bannerGradient="bg-[#0B0B0F]"
        fullBleedBanner
        products={customBuilds}
      />

      {/* 5. MSI Laptops */}
      <CategoryShowcaseRow
        title="MSI Laptops"
        subtitle="Creator & gaming series"
        ctaLabel="See All Products"
        ctaHref="/laptops"
        bannerImage="/Images/image29(3).png"
        bannerGradient="bg-gradient-to-b from-[#2A1118] via-[#140B10] to-[#020203]"
        products={msiLaptops}
        tabs={["MSI GS Series", "MSI GT Series", "MSI GL Series", "MSI GE Series"]}
      />

      {/* 6. Desktops */}
      <CategoryShowcaseRow
        title="Desktops"
        subtitle="Compact & full-tower rigs"
        ctaLabel="See All Products"
        ctaHref="/desktop-pcs"
        bannerImage="/Images/image29(4).png"
        bannerGradient="bg-gradient-to-b from-[#0F2442] via-[#0A1628] to-[#020203]"
        products={desktops}
        tabs={["MSI Infinite Series", "MSI Trident Series", "MSI Codex Series"]}
      />

      {/* 7. Gaming Monitors */}
      <CategoryShowcaseRow
        title="Gaming Monitors"
        ctaLabel="See All Products"
        ctaHref="/all-other-products"
        bannerImage="/Images/banners/gaming-monitors.png"
        bannerGradient="bg-[#0B0B0F]"
        fullBleedBanner
        products={monitors}
      />

      {/* 8. Brand logos */}
      <BrandLogos />

      {/* 9. Social / News grid */}
      <SocialNewsSection />

      {/* 10. Testimonials */}
      <TestimonialCarousel />

      {/* 11. Feature highlights */}
      <ServiceHighlights bgClass="bg-white" />
    </main>
  );
}
