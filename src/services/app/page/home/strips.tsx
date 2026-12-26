"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { Button } from "@/lib/components/ui/button";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

type Strip = StorefrontView["banners"][number];

/** 밝은 실 위에는 먹색 글자를 쓴다. */
function isLight(color = "#808080") {
  const [r, g, b] = [1, 3, 5].map((at) =>
    parseInt(color.slice(at, at + 2), 16),
  );
  return 0.3 * r + 0.59 * g + 0.11 * b > 150;
}

/**
 * 띠가 넓어지는 0.75초 동안 줄을 함께 민다. 넓어지기 전에는 줄의 끝이 짧아
 * 한 번에 밀면 뒤쪽 띠가 화면 밖에 남는다.
 */
function follow(box: HTMLElement, to: number) {
  const from = box.scrollLeft;
  const began = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - began) / 800);
    box.scrollLeft = from + (to - from) * (1 - (1 - t) ** 3);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * 홈 첫 화면. 조직을 가까이 찍은 색 띠가 틈 없이 화면을 채운다.
 * 마우스를 올리거나 누르면 그 띠가 넓어지며 그 색을 입은 사람이 나온다. 휴대폰에서는 옆으로 넘겨 나머지 색을 본다.
 */
export function Strips({
  strips,
  open,
  onOpen,
}: {
  strips: Strip[];
  open: number | null;
  onOpen(index: number | null): void;
}) {
  const rail = useRef<HTMLDivElement>(null);

  function press(index: number, target: HTMLElement) {
    const next = open === index ? null : index;
    onOpen(next);
    const box = rail.current;
    if (next === null || !box || box.scrollWidth <= box.clientWidth) return;
    const strip = target.closest<HTMLElement>(".tz-strip")!;
    const narrow = strip.parentElement!.querySelector<HTMLElement>(
      ".tz-strip:not([data-open])",
    )!.offsetWidth;
    follow(box, narrow * (index - 0.6));
  }

  return (
    <section
      aria-label={text.banners}
      className="tz-hero"
      data-open={open === null ? undefined : true}
      style={{ "--strips": strips.length } as CSSProperties}
    >
      {strips.every((strip) => strip.openImage) && (
        <p className="tz-strip-hint">색상을 눌러 착용 사진과 상품 보기</p>
      )}
      <div className="tz-strips" ref={rail}>
        {strips.map((strip, index) => {
          const name = strip.title || strip.alt;
          const opened = open === index;
          return (
            <div
              key={strip.image.url + index}
              className="tz-strip"
              data-open={opened || undefined}
              data-light={isLight(strip.color) || undefined}
              style={{ background: strip.color }}
              onPointerEnter={({ pointerType }) => {
                if (pointerType === "mouse") onOpen(index);
              }}
            >
              <img
                className="tz-strip-knit"
                src={strip.image.url}
                width={strip.image.width}
                height={strip.image.height}
                alt=""
                fetchPriority={index < 5 ? "high" : "auto"}
              />
              {strip.openImage && (
                <picture className="tz-strip-worn">
                  {strip.mobileImage && (
                    <source
                      media="(max-width: 768px)"
                      srcSet={strip.mobileImage.url}
                    />
                  )}
                  <img
                    src={strip.openImage.url}
                    width={strip.openImage.width}
                    height={strip.openImage.height}
                    alt={opened ? strip.alt : ""}
                    loading="lazy"
                  />
                </picture>
              )}
              <Button
                variant="plain"
                size="none"
                className="tz-strip-name"
                aria-expanded={opened}
                aria-label={name}
                onClick={({ currentTarget, detail }) => {
                  // 마우스는 올리는 순간 이미 열렸으므로 누를 때 닫지 않는다.
                  if (detail && matchMedia("(hover: hover)").matches)
                    onOpen(index);
                  else press(index, currentTarget);
                }}
              >
                <b>{name}</b>
                {strip.text && <small>{strip.text}</small>}
              </Button>
              {opened && (
                <Link href={strip.href} className="tz-strip-link">
                  {text.seeColor}
                </Link>
              )}
            </div>
          );
        })}
      </div>
      <p className="tz-wordmark" aria-hidden="true">
        {shopInfo.name}
      </p>
    </section>
  );
}
