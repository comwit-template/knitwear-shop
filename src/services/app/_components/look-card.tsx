"use client";
import Link from "next/link";
import type { StorefrontView } from "@/lib/storefront";
import { productHref } from "./product-card";

/** 입은 사진 한 장과 사진 속 니트. 룩 이름이 색 이름이면 상세도 그 색으로 연다. */
export function LookCard({ look }: { look: StorefrontView["looks"][number] }) {
  const { image, title, products } = look;
  const hrefOf = ({ id, detail }: (typeof products)[number]) =>
    productHref(
      id,
      detail.swatches.some(({ value }) => value === title) ? title : undefined,
    );
  const photo = (
    <img
      src={image.url}
      width={image.width}
      height={image.height}
      alt={title}
      loading="lazy"
    />
  );
  return (
    <figure className="tz-look">
      {products[0] ? (
        <Link href={hrefOf(products[0])} tabIndex={-1} aria-hidden="true">
          {photo}
        </Link>
      ) : (
        photo
      )}
      <figcaption>
        <b>{title}</b>
        {products.map((product) => (
          <Link key={product.id} href={hrefOf(product)}>
            {product.name}
          </Link>
        ))}
      </figcaption>
    </figure>
  );
}
