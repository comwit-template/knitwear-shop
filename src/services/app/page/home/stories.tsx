"use client";
import Link from "next/link";
import type { StorefrontView } from "@/lib/storefront";

/** 큰 사진과 짧은 글. 관리자 「이야기」에서 고친다. */
export function Stories({ stories }: { stories: StorefrontView["stories"] }) {
  if (!stories.length) return null;
  return (
    <div className="tz-stories">
      {stories.map(({ image, title, text, href }, index) => (
        <Link key={image.url + index} href={href}>
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt=""
            loading="lazy"
          />
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </Link>
      ))}
    </div>
  );
}
