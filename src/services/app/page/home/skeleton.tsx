"use client";

import { ProductCardBones } from "@/services/app/_components/product-card";

/** 홈 첫 화면의 Suspense fallback. 띠가 들어올 자리를 그대로 비워 둔다. */
export function HomeSkeleton() {
  return (
    <main className="shop-home" aria-busy="true">
      <div className="tz-hero" />
    </main>
  );
}

/** 홈 상품 섹션의 Suspense fallback. NewArrivals 와 같은 격자·카드 크기. 순수 UI. */
export function NewArrivalsSkeleton() {
  return (
    <div className="tz-first" aria-busy="true">
      <ul className="shop-product-grid">
        {Array.from({ length: 10 }, (_, index) => (
          <li key={index}>
            <ProductCardBones />
          </li>
        ))}
      </ul>
    </div>
  );
}
