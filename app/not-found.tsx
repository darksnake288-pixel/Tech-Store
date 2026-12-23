import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[720px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#0156FF]">
        Error 404
      </p>
      <h1 className="mt-2 text-[34px] font-bold text-black sm:text-[42px]">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-[#666666]">
        The page or product you&apos;re looking for may have moved or is no longer
        available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-[50px] bg-[#0156FF] px-7 text-[14px] font-semibold text-white hover:bg-[#0043CC]"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex h-12 items-center rounded-[50px] border-2 border-[#0156FF] px-7 text-[14px] font-semibold text-[#0156FF] hover:bg-[#0156FF] hover:text-white"
        >
          Browse Catalog
        </Link>
      </div>
    </main>
  );
}
