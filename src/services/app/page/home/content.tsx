"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { storefrontText as text } from "@/lib/ui-text";
import { LookCard } from "@/services/app/_components/look-card";
import { ProductCard } from "@/services/app/_components/product-card";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";
import { ColorRow } from "./color-row";
import { Stories } from "./stories";
import { Strips } from "./strips";

export function HomeContent({
  newArrivals,
  weights,
}: {
  newArrivals: ReactNode;
  weights?: ReactNode;
}) {
  const home = useCatalog((s) => s.home.suspend()).data;
  const [open, setOpen] = useState<number | null>(null);
  if (!home) return null;
  const strip = open === null ? undefined : home.banners[open];
  const looks = home.looks.slice(0, 8);
  return (
    <main className="shop-home">
      {home.banners.length > 0 && (
        <Strips strips={home.banners} open={open} onOpen={setOpen} />
      )}
      {strip && strip.productIds.length > 0 ? (
        <ColorRow strip={strip} shelf={home.shelf} />
      ) : (
        newArrivals
      )}
      {weights}
      {home.collections.map((collection, index) => (
        <section
          key={collection.title + index}
          className="tz-section"
          data-photo={collection.image ? true : undefined}
        >
          <h2>{collection.title}</h2>
          <ul className="shop-product-grid">
            {collection.image && (
              <li className="tz-section-photo">
                <img
                  src={collection.image.url}
                  width={collection.image.width}
                  height={collection.image.height}
                  alt=""
                  loading="lazy"
                />
              </li>
            )}
            {collection.products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {looks.length > 0 && (
        <section className="tz-section">
          <div className="tz-section-head">
            <h2>{text.looks}</h2>
            <Link href="/looks" className="tz-link">
              모두 보기
            </Link>
          </div>
          <ul className="tz-look-wall">
            {looks.map((look, index) => (
              <li key={look.image.url + index}>
                <LookCard look={look} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <Stories stories={home.stories} />
      <ShopFooter />
    </main>
  );
}
