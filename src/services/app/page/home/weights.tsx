"use client";
import { storefrontText as text } from "@/lib/ui-text";
import { WeightPicker } from "@/services/app/_components/weight-picker";
import { useCatalog } from "@/services/app/state/catalog";
import { NEW_ARRIVALS } from "./new-arrivals";

/** 홈의 두께 고르기. 누르면 실로 고르기 화면으로 간다. */
export function Weights() {
  const list = useCatalog((s) => s.list.suspend(NEW_ARRIVALS));
  if (!list.data.items.some((product) => product.detail.yarn)) return null;
  return (
    <section className="tz-section" aria-label={text.yarn}>
      <div className="tz-section-head">
        <h2>{text.yarnLead}</h2>
      </div>
      <WeightPicker products={list.data.items} pick={{}} />
    </section>
  );
}
