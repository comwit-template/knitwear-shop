import type { ProductView } from "./types";

/** 실의 두께. 순서대로 화면에 나온다. */
export const YARN_WEIGHTS = [
  { id: "thin", name: "얇은", text: "재킷 안에 한 겹 더 입어요" },
  { id: "mid", name: "보통", text: "한 장만 입어도 되는 날에 꺼내요" },
  { id: "thick", name: "두꺼운", text: "겉옷 대신 걸치고 나가요" },
] as const;
export type YarnWeight = (typeof YARN_WEIGHTS)[number]["id"];

/** 세탁과 보관. 상품마다 네 가지를 고른다. 그림은 `CareMark` 가 같은 id 로 그린다. */
export const CARE_MARKS = [
  {
    id: "hand",
    name: "손세탁",
    text: "30도 아래 물에 중성세제를 풀고 눌러 빨아요",
  },
  { id: "net", name: "세탁망", text: "뒤집어 망에 넣고 울 코스로 돌려요" },
  { id: "dry", name: "드라이클리닝", text: "첫 세탁은 세탁소에 맡겨요" },
  { id: "press", name: "비틀지 않기", text: "수건으로 감싸 물기를 눌러 빼요" },
  { id: "flat", name: "뉘어 말리기", text: "그늘에서 모양을 잡아 펴 둬요" },
  { id: "steam", name: "스팀", text: "천을 덮고 김만 쐬어 결을 펴요" },
  { id: "brush", name: "빗기", text: "솔로 결을 따라 한 방향으로 빗어요" },
  { id: "fold", name: "접어 두기", text: "옷걸이 대신 접어서 서랍에 넣어요" },
] as const;
export type CareId = (typeof CARE_MARKS)[number]["id"];

export type YarnPick = { weight?: string; color?: string };
export type YarnMatch = { product: ProductView; color?: string };

/** 색 이름은 옵션 값이다. 관리자에서 색 견본을 적은 값만 고르기에 나온다. */
export const colorsOf = (product: ProductView) =>
  product.detail.swatches.map(({ value }) => value);

/** 고른 두께와 색에 맞는 니트. 색을 고르면 그 색으로 보여 주고, 고르지 않으면 상품마다 한 번씩 나온다. */
export const matchYarn = (
  products: ProductView[],
  { weight, color }: YarnPick,
): YarnMatch[] =>
  products
    .filter(
      ({ detail }) =>
        (!weight || detail.yarn?.weight === weight) &&
        (!color || detail.swatches.some(({ value }) => value === color)),
    )
    .map((product) => ({ product, ...(color ? { color } : {}) }));

/** 상품들이 가진 색을 이름이 겹치지 않게 모은다. `order` 에 있는 이름이 앞에 온다. */
export function yarnColors(products: ProductView[], order: string[] = []) {
  const found = new Map<string, string | undefined>();
  for (const { value, color } of products.flatMap((p) => p.detail.swatches))
    if (!found.get(value)) found.set(value, color);
  const rank = (name: string) =>
    order.includes(name) ? order.indexOf(name) : order.length;
  return [...found]
    .map(([name, color]) => ({ name, color }))
    .toSorted((a, b) => rank(a.name) - rank(b.name));
}

/** 옵션에 붙은 색 견본. 색을 고르지 않았으면 첫 색이다. */
export const swatchOf = ({ detail }: ProductView, color?: string) =>
  detail.swatches.find(({ value }) => value === color) ?? detail.swatches[0];

/** 그 색의 상품 사진. 연결한 사진이 없으면 첫 사진이다. */
export function photoOf(product: ProductView, color?: string) {
  const { image } = swatchOf(product, color) ?? {};
  return product.images.find(({ url }) => url === image) ?? product.images[0];
}
