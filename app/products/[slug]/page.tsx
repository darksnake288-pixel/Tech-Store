import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetailView from "../../components/ProductDetailView";
import { getProductBySlug, PRODUCTS } from "../../data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const filler = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  const related = [...sameCategory, ...filler].slice(0, 5);

  return <ProductDetailView product={product} relatedProducts={related} />;
}
