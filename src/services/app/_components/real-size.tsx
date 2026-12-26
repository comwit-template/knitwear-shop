"use client";
import { useMobile } from "@comwit/ui";
import { useState, type CSSProperties } from "react";
import type { ImageAsset } from "@/lib/image";
import { Button } from "@/lib/components/ui/button";
import { storefrontText as text } from "@/lib/ui-text";
import { SCALE_LIMITS, useScreenScale } from "./use-screen-scale";

const ZOOMS = [
  { value: 1, label: "실물 크기" },
  { value: 3, label: "3배" },
];

/** 조직 사진을 손에 든 크기 그대로 보여 준다. 자의 눈금도 같은 비율로 따라온다. */
export function RealSize({
  texture,
  widthCm,
  name,
}: {
  texture: ImageAsset;
  widthCm: number;
  name: string;
}) {
  const { isMobile } = useMobile();
  const { pxPerCm, fitted, fit } = useScreenScale(isMobile);
  const [zoom, setZoom] = useState(1);
  const [fitting, setFitting] = useState(false);
  const cm = pxPerCm * zoom;
  return (
    <div
      className="tz-real"
      style={{ "--cm": `${cm}px`, "--card": `${pxPerCm}px` } as CSSProperties}
    >
      <div className="tz-real-stage">
        {fitting ? (
          <div className="tz-real-card">
            <span>{text.fitCard}</span>
          </div>
        ) : (
          <figure
            style={{
              width: widthCm * cm,
              aspectRatio: `${texture.width} / ${texture.height}`,
            }}
          >
            <img
              src={texture.url}
              width={texture.width}
              height={texture.height}
              alt={`${name} 짜임`}
              loading="lazy"
            />
          </figure>
        )}
        {!fitting && (
          <p className="tz-ruler" aria-hidden="true">
            {Array.from({ length: 31 }, (_, index) => (
              <i key={index}>{index}</i>
            ))}
          </p>
        )}
      </div>
      <div className="tz-real-tools">
        {fitting ? (
          <>
            <input
              type="range"
              min={SCALE_LIMITS.min}
              max={SCALE_LIMITS.max}
              step={0.5}
              value={pxPerCm}
              aria-label="카드 크기 맞추기"
              onChange={(event) => fit(Number(event.target.value))}
            />
            <Button
              variant="plain"
              size="none"
              className="tz-link"
              onClick={() => {
                fit(pxPerCm);
                setFitting(false);
              }}
            >
              크기 저장
            </Button>
          </>
        ) : (
          <>
            <div role="group" aria-label="보는 크기" className="tz-toggle">
              {ZOOMS.map(({ value, label }) => (
                <Button
                  key={value}
                  variant="plain"
                  size="none"
                  aria-pressed={zoom === value}
                  onClick={() => setZoom(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
            <Button
              variant="plain"
              size="none"
              className="tz-link"
              onClick={() => {
                setZoom(1);
                setFitting(true);
              }}
            >
              {fitted ? "크기 다시 맞추기" : "카드로 크기 맞추기"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
