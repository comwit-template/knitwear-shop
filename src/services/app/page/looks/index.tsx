"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { storefrontText as text } from "@/lib/ui-text";
import { LookCard } from "@/services/app/_components/look-card";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";

export default function Looks() {
  return (
    <AppScreen>
      <main className="tz-page">
        <h1 className="shop-page-title">{text.looks}</h1>
        <Suspense fallback={<LooksSkeleton />}>
          <LookList />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function LookList() {
  const looks = useCatalog((s) => s.home.suspend()).data?.looks ?? [];
  if (!looks.length) return <EmptyState title="아직 올린 룩이 없어요." />;
  return (
    <ul className="tz-look-wall">
      {looks.map((look, index) => (
        <li key={look.image.url + index}>
          <LookCard look={look} />
        </li>
      ))}
    </ul>
  );
}

function LooksSkeleton() {
  return (
    <ul className="tz-look-wall" aria-busy="true">
      {Array.from({ length: 8 }, (_, index) => (
        <li key={index}>
          <Skeleton className="aspect-[4/5] w-full rounded-none" />
        </li>
      ))}
    </ul>
  );
}
