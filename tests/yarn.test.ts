import { expect, it } from "vitest";
import {
  emptyProductDetail,
  matchYarn,
  photoOf,
  swatchOf,
  yarnColors,
  type ProductView,
  type YarnWeight,
} from "@/lib/commerce";
import { sampleData } from "@/lib/sample-shop";

// 견본 상품은 가게가 바꿀 수 있으므로 셈에 쓸 니트를 따로 둔다.
const picture = (url: string) => ({ url, width: 4, height: 5 });
const knit = (id: string, weight: YarnWeight | null, colors: string[]) =>
  ({
    id,
    images: [...colors, "worn"].map((color) => picture(`${id}-${color}`)),
    detail: {
      ...emptyProductDetail(),
      swatches: colors.map((value) => ({
        value,
        color: "#808080",
        image: `${id}-${value}`,
      })),
      yarn: weight && { weight, gauge: "", widthCm: 9, care: [] },
    },
  }) as unknown as ProductView;
const knits = [
  knit("crew", "thick", ["oat", "moss"]),
  knit("turtle", "thin", ["ink", "oat"]),
  knit("plain", null, []),
];
const ids = (pick: Parameters<typeof matchYarn>[1]) =>
  matchYarn(knits, pick).map(({ product }) => product.id);

it("finds knits by weight, by color and by both", () => {
  expect(ids({ weight: "thin" })).toEqual(["turtle"]);
  expect(ids({ color: "oat" })).toEqual(["crew", "turtle"]);
  expect(ids({ weight: "thin", color: "moss" })).toEqual([]);
  expect(ids({})).toEqual(["crew", "turtle", "plain"]);
  expect(matchYarn(knits, { color: "oat" })[1].color).toBe("oat");
});

it("shows the photo of the chosen color and falls back to the first one", () => {
  expect(photoOf(knits[0], "moss")?.url).toBe("crew-moss");
  expect(photoOf(knits[0], "없는 색")?.url).toBe("crew-oat");
  expect(swatchOf(knits[2])).toBeUndefined();
  expect(photoOf(knits[2])?.url).toBe("plain-worn");
});

it("lists each color once in the order of the strips", () => {
  expect(yarnColors(knits, ["ink", "moss"]).map(({ name }) => name)).toEqual([
    "ink",
    "moss",
    "oat",
  ]);
});

it("gives every sample strip and yarn choice something to show", () => {
  const { products, home } = sampleData;
  for (const { title, productIds } of home.banners) {
    const shown = matchYarn(products, { color: title }).map(
      (m) => m.product.id,
    );
    expect(shown.toSorted(), title).toEqual(productIds.toSorted());
    expect(shown.length, title).toBeGreaterThan(0);
  }
  for (const { detail } of products) {
    if (!detail.yarn) continue;
    expect(detail.yarn.care.length).toBeLessThanOrEqual(4);
    for (const swatch of detail.swatches) expect(swatch.texture).toBeDefined();
  }
});
