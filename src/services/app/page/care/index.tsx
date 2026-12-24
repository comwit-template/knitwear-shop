"use client";
import { Suspense } from "react";
import { YARN_WEIGHTS, type CareId } from "@/lib/commerce";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { storefrontText as text } from "@/lib/ui-text";
import { CareList } from "@/services/app/_components/care-mark";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { WeightPicker } from "@/services/app/_components/weight-picker";
import { useCatalog } from "@/services/app/state/catalog";

const KNITS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

/** 실의 두께마다 세탁 그림 네 개. 그림은 그 두께의 상품에 적은 것을 모아 많이 나온 순서로 보여 준다. */
export default function Care() {
  return (
    <AppScreen>
      <main className="tz-page">
        <Suspense
          fallback={<Skeleton className="aspect-[4/5] w-full rounded-none" />}
        >
          <CareGuide />
        </Suspense>
        <ShopFooter />
      </main>
    </AppScreen>
  );
}

function CareGuide() {
  const { list, home } = useCatalog((s) => ({
    list: s.list.suspend(KNITS),
    home: s.home.suspend(),
  }));
  const story = home.data?.stories.find(({ href }) => href === "/care");
  const guides = YARN_WEIGHTS.flatMap(({ id, name }) => {
    const knits = list.data.items.filter(
      ({ detail }) => detail.yarn?.weight === id,
    );
    const count = new Map<CareId, number>();
    for (const mark of knits.flatMap(({ detail }) => detail.yarn!.care))
      count.set(mark, (count.get(mark) ?? 0) + 1);
    const care = [...count]
      .toSorted((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([mark]) => mark);
    return care.length ? [{ id, name, care }] : [];
  });
  return (
    <>
      <div className="tz-care-top" data-photo={story ? true : undefined}>
        {story && (
          <img
            src={story.image.url}
            width={story.image.width}
            height={story.image.height}
            alt=""
          />
        )}
        <div>
          <h1 className="shop-page-title">{text.care}</h1>
          {story?.text && <p>{story.text}</p>}
        </div>
      </div>
      {guides.length ? (
        guides.map(({ id, name, care }) => (
          <section key={id} className="tz-care-row">
            <h2>{name} 실</h2>
            <CareList care={care} />
          </section>
        ))
      ) : (
        <EmptyState title="아직 적은 세탁법이 없어요." />
      )}
      <p className="tz-note">{text.careNote}</p>
      {guides.length > 0 && (
        <section className="tz-section" aria-label={text.yarn}>
          <WeightPicker products={list.data.items} pick={{}} />
        </section>
      )}
    </>
  );
}
