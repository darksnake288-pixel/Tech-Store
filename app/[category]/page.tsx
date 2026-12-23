import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CatalogView from "../components/CatalogView";
import {
  CATEGORIES,
  CATEGORY_MAP,
  type CategorySlug,
} from "../data/products";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_MAP[category as CategorySlug];
  if (!meta) return { title: "Category Not Found" };
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = CATEGORY_MAP[category as CategorySlug];
  if (!meta) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-[1410px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-40 animate-pulse rounded bg-[#F5F7FF]" />
        </div>
      }
    >
      <CatalogView initialCategory={meta.slug} categoryMeta={meta} />
    </Suspense>
  );
}
