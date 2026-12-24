"use client";
import Link from "next/link";
import {
  matchYarn,
  yarnColors,
  YARN_WEIGHTS,
  type YarnPick,
} from "@/lib/commerce";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { storefrontText as text } from "@/lib/ui-text";
import { ProductCard } from "@/services/app/_components/product-card";
import {
  WeightPicker,
  yarnHref,
} from "@/services/app/_components/weight-picker";
import { useCatalog } from "@/services/app/state/catalog";

// 실 정보를 적은 니트만 고를 수 있다. 한 번에 100벌까지 본다.
const KNITS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

export function YarnFinder({ pick }: { pick: YarnPick }) {
  const { list, home } = useCatalog((s) => ({
    list: s.list.suspend(KNITS),
    home: s.home.suspend(),
  }));
  if (list.isError) return <p role="alert">{list.error}</p>;
  const knits = list.data.items.filter(({ detail }) => detail.yarn);
  if (!knits.length) return <EmptyState title={text.empty} />;
  const order = (home.data?.banners ?? []).flatMap(({ title }) => title ?? []);
  const found = matchYarn(knits, pick);
  const weight = YARN_WEIGHTS.find(({ id }) => id === pick.weight);
  return (
    <>
      <WeightPicker products={knits} pick={pick} replace />
      <ul className="tz-colors" aria-label="실 색">
        {yarnColors(knits, order).map(({ name, color }) => {
          const chosen = pick.color === name;
          return (
            <li key={name}>
              <Link
                href={yarnHref({ ...pick, color: chosen ? undefined : name })}
                replace
                scroll={false}
                aria-current={chosen || undefined}
              >
                <i style={{ background: color }} />
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="tz-section-head tz-found">
        <p role="status">
          {[pick.color, weight && `${weight.name} 실`]
            .filter(Boolean)
            .join(" · ") || text.allProducts}{" "}
          <small>{found.length}벌</small>
        </p>
        {(pick.weight || pick.color) && (
          <Link href="/yarn" replace scroll={false} className="tz-link">
            처음부터 고르기
          </Link>
        )}
      </div>
      {found.length ? (
        <ul className="shop-product-grid">
          {found.map(({ product, color }) => (
            <li key={product.id}>
              <ProductCard product={product} color={color} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={text.empty} />
      )}
    </>
  );
}
