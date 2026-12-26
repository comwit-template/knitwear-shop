"use client";
import Link from "next/link";
import {
  matchYarn,
  swatchOf,
  YARN_WEIGHTS,
  type ProductView,
  type YarnPick,
} from "@/lib/commerce";

export const yarnHref = ({ weight, color }: YarnPick) => {
  const query = new URLSearchParams();
  if (weight) query.set("weight", weight);
  if (color) query.set("color", color);
  return query.size ? `/yarn?${query}` : "/yarn";
};

/** 세 가지 두께의 조직을 같은 배율로 나란히 놓는다. 색을 골랐으면 그 색의 조직으로 바뀐다. */
export function WeightPicker({
  products,
  pick,
  replace,
}: {
  products: ProductView[];
  pick: YarnPick;
  replace?: boolean;
}) {
  return (
    <ul className="tz-weights">
      {YARN_WEIGHTS.map(({ id, name, text }) => {
        const [match] = [
          ...matchYarn(products, { weight: id, color: pick.color }),
          ...matchYarn(products, { weight: id }),
        ].filter(({ product, color }) => swatchOf(product, color)?.texture);
        if (!match) return null;
        const { yarn } = match.product.detail;
        const texture = swatchOf(match.product, match.color)!.texture!;
        const chosen = pick.weight === id;
        return (
          <li key={id}>
            <Link
              href={yarnHref({ ...pick, weight: chosen ? undefined : id })}
              replace={replace}
              scroll={!replace}
              aria-current={chosen || undefined}
            >
              {/* 사진에 담긴 실제 길이로 배율을 맞춰, 셋의 코 크기를 그대로 견줄 수 있다. */}
              <span
                className="tz-weight-knit"
                style={{
                  backgroundImage: `url("${texture.url}")`,
                  backgroundSize: `calc(${yarn!.widthCm} * var(--tz-cm)) auto`,
                }}
              />
              <b>{name} 실</b>
              <span>{text}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
