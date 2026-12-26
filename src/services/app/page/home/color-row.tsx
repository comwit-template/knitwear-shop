"use client";
import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";
import { ProductCard } from "@/services/app/_components/product-card";

/** 펼친 띠의 색으로 나오는 니트 한 줄. */
export function ColorRow({
  strip,
  shelf,
}: {
  strip: StorefrontView["banners"][number];
  shelf: ProductView[];
}) {
  const products = strip.productIds.flatMap(
    (id) => shelf.find((product) => product.id === id) ?? [],
  );
  const name = strip.title || strip.alt;
  return (
    <section className="tz-first" aria-label={`${name} 니트`}>
      <div className="tz-section-head">
        <h2>
          {name} <small>{products.length}개</small>
        </h2>
        <Link href={strip.href} className="tz-link">
          두께별 니트 보기
        </Link>
      </div>
      <ul className="shop-product-grid" key={name}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} color={strip.title} />
          </li>
        ))}
      </ul>
    </section>
  );
}
