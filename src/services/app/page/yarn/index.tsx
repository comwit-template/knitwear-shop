"use client";
import { Suspense, use } from "react";
import type { YarnPick } from "@/lib/commerce";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { storefrontText as text } from "@/lib/ui-text";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { ProductListSkeleton } from "@/services/app/page/products/skeleton";
import { YarnFinder } from "./yarn-finder";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** 두께와 색을 고르면 맞는 니트가 나온다. 고른 값은 주소에 남아 그대로 공유할 수 있다. */
export default function Yarn({ searchParams }: Props) {
  return (
    <AppScreen>
      <main className="tz-page">
        <h1 className="shop-page-title">{text.yarnLead}</h1>
        <Suspense fallback={<ProductListSkeleton />}>
          <RouteFinder searchParams={searchParams} />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function RouteFinder({ searchParams }: Props) {
  // Next keeps this page mounted during exit. Its own searchParams stay scoped to this entry.
  const { weight, color } = use(searchParams);
  const pick: YarnPick = {
    weight: typeof weight === "string" ? weight : undefined,
    color: typeof color === "string" ? color : undefined,
  };
  return <YarnFinder pick={pick} />;
}
