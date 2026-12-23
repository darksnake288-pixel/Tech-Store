import { Suspense } from "react";
import type { Metadata } from "next";
import CatalogView from "../components/CatalogView";

export const metadata: Metadata = {
  title: "All Products",
  description:
    "Browse laptops, gaming desktops, custom PCs, monitors, components, networking, printers, and repair services.",
};

function CatalogFallback() {
  return (
    <div className="mx-auto w-full max-w-[1410px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-32 animate-pulse rounded bg-[#F5F7FF]" />
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="h-72 animate-pulse rounded bg-[#F5F7FF]" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <CatalogView />
    </Suspense>
  );
}
