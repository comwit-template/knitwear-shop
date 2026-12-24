"use client";

import { useState } from "react";
import { keepPreviousKey } from "@/lib/state";
import { useCatalog } from "@/services/app/state/catalog";
import { useMobile } from "@comwit/ui";
import { swatchOf, YARN_WEIGHTS } from "@/lib/commerce";
import { storefrontText as text } from "@/lib/ui-text";
import { CareList } from "@/services/app/_components/care-mark";
import { RealSize } from "@/services/app/_components/real-size";
import { Gallery } from "./gallery";
import { Purchase } from "./purchase";
import { Story } from "./story";
import { ProductNotFound } from "./not-found";

export { ProductDetailSkeleton } from "./skeleton";
export { ProductNotFound } from "./not-found";

// 상품 상세. 디자인은 섹션 파일로 나눠 바꾼다(page.ai.md). 담기는 useCart.actions.
//
// 진입 셋이 같은 `.suspend(id)` 한 줄을 탄다(state.ai.md → Detail seed).
//   - 직접 진입·새로고침·공유·봇: suspend → 같은 요청에서 SSR(SEO), 결과는 클라 캐시로 스트리밍.
//   - 목록에서 소프트 내비: detail 모델의 `seed` 가 list 캐시의 항목을 찾아 바로 그린다(`isPartial: true`, 스켈레톤 없음).
//     커밋 뒤 백그라운드로 전체 상세를 다시 받아 최신 재고로 올라간다.
//   - 목록 캐시가 없는 소프트 내비(장바구니 → 상품): 클라에서 기다리는 동안 스켈레톤.
// 상세에만 있는 데이터(관련 상품·리뷰 등)는 별도 query 를 자식 컴포넌트의 자기 Suspense 경계 안에서 `.suspend()` 한다
// (섹션 뼈대 fallback) — 상세 본문 선택자에는 detail 만 `.suspend()` 한다.
export default function ProductDetail({
  productId,
  color,
}: {
  productId: string | undefined;
  /** 처음 골라 둘 색. 이 상품에 없는 색이면 첫 색으로 연다. */
  color?: string;
}) {
  const { isMobile } = useMobile();
  const catalog = useCatalog((state) => ({
    // 뒤로 가는 동안 라우터에서 ID가 사라져도 이 화면의 마지막 조회를 유지한다.
    detail: state.detail.suspend(productId ?? keepPreviousKey),
    actions: state.actions,
  }));
  const [chosen, setChosen] = useState(color);
  const product = catalog.detail.data;
  if (productId == null && !product && !catalog.detail.isSuccess) return null;

  // 없는 상품은 queryFn 이 null 을 돌려준다(목록 캐시에 남은 삭제 상품도 재조회가 null). 오류는 not-found 가 아니다:
  // seed 위에서 재조회가 실패하면 `isError` 와 함께 목록 항목이 그대로 남는다.
  if (!product) return <ProductNotFound />;

  // 이 템플릿의 목록 항목은 곧 상세(같은 presentProduct)라 `isPartial` 동안에도 모든 필드가 있다.
  // 상세에만 있는 필드를 더하면 `catalog.detail.isPartial ? <SectionBones /> : <Section data={product.x} />` 로 가른다.
  const swatch = swatchOf(product, chosen);
  const { yarn } = product.detail;
  const purchase = (
    <Purchase
      key={product.id}
      product={product}
      mobile={isMobile}
      color={swatch?.value}
      onColor={setChosen}
    />
  );
  // 고르지 않은 색의 사진은 빼고, 고른 색을 맨 앞에 둔다. 조직 사진은 입은 사진 앞에 끼운다.
  const swatches = product.detail.swatches.flatMap(({ image }) => image ?? []);
  const [first, ...others] = product.images
    .filter(({ url }) => url === swatch?.image || !swatches.includes(url))
    .toSorted(
      (a, b) =>
        Number(b.url === swatch?.image) - Number(a.url === swatch?.image),
    );
  const images = [first, ...others, swatch?.texture].filter((image) => !!image);
  return (
    <main
      aria-busy={catalog.detail.isPartial}
      className="shop-detail"
      data-mobile={isMobile || undefined}
    >
      <div className="tz-top">
        <Gallery key={swatch?.value} name={product.name} images={images} />
        <section className="shop-product-info">
          <h1>{product.name}</h1>
          <p className="shop-price">{product.priceLabel}</p>
          <p className="shop-description">{product.description}</p>
          {!isMobile && purchase}
        </section>
      </div>
      {yarn && (
        <section className="tz-yarn" aria-label={text.realSize}>
          {swatch?.texture && (
            <RealSize
              texture={swatch.texture}
              widthCm={yarn.widthCm}
              name={`${product.name} ${swatch.value}`}
            />
          )}
          <div className="tz-yarn-info">
            <h2>{text.realSize}</h2>
            <p>
              {YARN_WEIGHTS.find(({ id }) => id === yarn.weight)!.name} 실
              {yarn.gauge && ` · ${yarn.gauge}`}
            </p>
            {yarn.care.length > 0 && <CareList care={yarn.care} />}
          </div>
        </section>
      )}
      <Story detail={product.detail} />
      {isMobile && purchase}
    </main>
  );
}
