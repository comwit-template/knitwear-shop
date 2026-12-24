"use client";

import Link from "next/link";
import { photoOf, swatchOf, type ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";

/** 고른 색까지 적은 상세 주소. */
export const productHref = (id: string, color?: string) =>
  `/products/${id}` + (color ? `?color=${encodeURIComponent(color)}` : "");

/**
 * 상품 카드(목록·홈 공용). `color` 를 주면 그 색 사진을 보여 주고 상세도 그 색으로 연다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({
  product,
  color,
}: {
  product: ProductView;
  color?: string;
}) {
  const photo = photoOf(product, color);
  const { swatches } = product.detail;
  const shown = swatchOf(product, color)?.value;
  const soldOut = product.skus
    .filter(
      (sku) => !color || sku.options.some((option) => option.value === color),
    )
    .every((sku) => sku.available < 1);
  return (
    <Link href={productHref(product.id, color)} className="tz-card">
      <span className="tz-card-photo">
        {photo ? (
          <img
            src={photo.thumb ?? photo.url}
            srcSet={
              photo.thumb ? `${photo.thumb} 480w, ${photo.url} 960w` : undefined
            }
            sizes="(max-width: 768px) 50vw, 20vw"
            width={photo.width}
            height={photo.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : null}
        {soldOut && <em>품절</em>}
      </span>
      <span className="tz-card-name">{product.name}</span>
      <span className="tz-card-price">{product.priceLabel}</span>
      {swatches.length > 1 && (
        <span className="tz-dots" aria-label={`색상 ${swatches.length}가지`}>
          {swatches.map((swatch) => (
            <i
              key={swatch.value}
              data-shown={swatch.value === shown || undefined}
              style={{ background: swatch.color }}
            />
          ))}
        </span>
      )}
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden className="tz-card">
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-1 h-5 w-16" />
    </div>
  );
}
