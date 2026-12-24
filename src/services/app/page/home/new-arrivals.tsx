"use client";

import Link from "next/link";
import { useCatalog } from "@/services/app/state/catalog";
import { storefrontText as text } from "@/lib/ui-text";
import { ProductCard } from "@/services/app/_components/product-card";

// 읽는 상태: useCatalog list(.suspend — 기본 필터, 첫 페이지 20개). 목록 화면과 인자가 달라 캐시 키도 따로다.
// 홈에 다시 오면 같은 인자의 캐시로 바로 그린다. 카드는 평범한 링크 — 상세는 detail 의 `seed` 가 이 캐시에서 항목을 찾아 바로 그린다.
export const NEW_ARRIVALS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 20 },
};
/** 홈에는 앞의 열 벌만 둔다. 나머지는 목록에서 본다. */
const SHOWN = 10;

export function NewArrivals() {
  const catalog = useCatalog((state) => ({
    list: state.list.suspend(NEW_ARRIVALS),
  }));
  const list = catalog.list;

  if (list.isError)
    return <p className="mt-4 text-body text-destructive">{list.error}</p>;
  if (list.data.items.length === 0) return null;

  return (
    <section aria-label={text.newArrivals} className="tz-first">
      <div className="tz-section-head">
        <h2>
          {text.newArrivals} <small>{list.data.total}벌</small>
        </h2>
        <Link href="/products" className="tz-link">
          모두 보기
        </Link>
      </div>
      <ul className="shop-product-grid">
        {list.data.items.slice(0, SHOWN).map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
