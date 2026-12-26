import type { CareId, YarnWeight } from "@/lib/commerce";

/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 */

/** 실 색. 왼쪽부터 홈 첫 화면의 띠가 되고, `id` 는 사진 파일 이름에, `name` 은 상품의 색 옵션에 쓴다. */
export const yarnColors = [
  { id: "oat", name: "귀리", label: "Oat", color: "#d3c6ae" },
  { id: "mustard", name: "겨자", label: "Mustard", color: "#a97f3a" },
  { id: "brick", name: "벽돌", label: "Brick", color: "#8b4937" },
  { id: "chestnut", name: "밤", label: "Chestnut", color: "#56392d" },
  { id: "ink", name: "먹", label: "Ink", color: "#29292b" },
  { id: "moss", name: "이끼", label: "Moss", color: "#605f43" },
  { id: "slate", name: "잿빛 파랑", label: "Slate", color: "#707e8b" },
  { id: "fog", name: "안개", label: "Fog", color: "#aeaca8" },
] as const;
type ColorId = (typeof yarnColors)[number]["id"];
const colorOf = (id: ColorId) => yarnColors.find((color) => color.id === id)!;

type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진, 조직 사진. */
  swatches?: {
    value: string;
    color?: string;
    image?: string;
    texture?: string;
  }[];
  scenes?: { image: string; title: string; text: string }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
  yarn?: {
    weight: YarnWeight;
    gauge: string;
    widthCm: number;
    care: CareId[];
  };
};

/** 견본 사진의 크기. 여기 없는 파일은 상품 사진(960×1200)으로 본다. */
export const pictureSize = (file: string): [width: number, height: number] =>
  /^(look|still)-/.test(file)
    ? [1120, 1400]
    : /^tex-(jersey|finerib)-/.test(file)
      ? [1280, 809]
      : /^tex-/.test(file)
        ? [900, 1350]
        : [960, 1200];

/** 두께마다 어울리는 세탁법. 상품의 `care` 를 적으면 그것을 쓴다. */
const CARE: Record<YarnWeight, CareId[]> = {
  thin: ["net", "flat", "steam", "fold"],
  mid: ["hand", "press", "flat", "brush"],
  thick: ["hand", "press", "flat", "fold"],
};
/** 조직 사진. `widthCm` 는 사진에 담긴 니트의 실제 가로 길이다. */
const TEXTURE = {
  cable: { weight: "thick", gauge: "5게이지", widthCm: 13 },
  rib: { weight: "thick", gauge: "3게이지", widthCm: 11 },
  brushed: { weight: "mid", gauge: "5게이지", widthCm: 6.6 },
  waffle: { weight: "mid", gauge: "7게이지", widthCm: 10 },
  jersey: { weight: "thin", gauge: "14게이지", widthCm: 12 },
  finerib: { weight: "thin", gauge: "12게이지", widthCm: 15 },
} as const;

const knit = ({
  id,
  texture,
  colors,
  sizes,
  measures,
  fiber,
  look,
  soldOut,
  ...item
}: Pick<
  SampleItem,
  "id" | "name" | "category" | "price" | "description" | "scenes"
> & {
  texture: keyof typeof TEXTURE;
  colors: ColorId[];
  /** 비우면 한 가지 크기다. */
  sizes?: string[];
  /** 실측(cm). 첫 줄은 재는 자리, 다음 줄은 `sizes` 순서다. */
  measures: [string[], ...number[][]];
  fiber: string;
  /** 입은 사진. `look-이름.webp` 의 이름을 적는다. 색이 같은 띠에서 맨 앞에 나온다. */
  look?: ColorId | "dress" | "zip";
  soldOut?: [color: ColorId, size?: string][];
}): SampleItem => {
  const [places, ...rows] = measures;
  // 착용 사진은 색상을 바꿔도 같은 한 장을 보여 준다.
  const wornColor =
    look === "dress" ? "chestnut" : look === "zip" ? "ink" : look;
  return {
    ...item,
    description: wornColor
      ? `${item.description}\n착용 색상 · ${colorOf(wornColor).name}`
      : item.description,
    id,
    images: [
      ...colors.map((color) => `${id}-${color}.webp`),
      ...(look ? [`look-${look}.webp`] : []),
    ],
    options: [
      { name: "색상", values: colors.map((color) => colorOf(color).name) },
      ...(sizes ? [{ name: "사이즈", values: sizes }] : []),
    ],
    soldOut: soldOut?.map(([color, size]) =>
      [colorOf(color).name, ...(size ? [size] : [])].join("/"),
    ),
    swatches: colors.map((color) => ({
      value: colorOf(color).name,
      color: colorOf(color).color,
      image: `${id}-${color}.webp`,
      texture: `tex-${texture}-${color}.webp`,
    })),
    yarn: { ...TEXTURE[texture], care: CARE[TEXTURE[texture].weight] },
    table: {
      title: "실측 사이즈 (cm)",
      columns: ["사이즈", ...places],
      rows: rows.map((row, index) => [
        sizes?.[index] ?? "FREE",
        ...row.map((cm) => `${cm}`),
      ]),
    },
    facts: [
      ["혼용률", fiber],
      ["게이지", TEXTURE[texture].gauge],
    ],
  };
};

export const categories = [
  { id: "pullover", name: "풀오버", image: "cable-crew-oat.webp" },
  { id: "cardigan", name: "카디건", image: "brushed-cardigan-moss.webp" },
  { id: "dress-vest", name: "원피스·베스트", image: "waffle-vest-fog.webp" },
  { id: "accessory", name: "머플러·비니", image: "rib-muffler-slate.webp" },
];

const TOP = ["어깨", "가슴 단면", "소매", "총장"];

export const items: SampleItem[] = [
  knit({
    id: "cable-crew",
    name: "케이블 크루넥",
    category: "pullover",
    price: 248000,
    description:
      "앞뒤와 소매에 굵은 꽈배기 무늬를 넣었어요. M 사이즈는 가슴 단면이 57cm로 셔츠 위에 겹쳐 입기 좋아요.",
    texture: "cable",
    colors: ["oat", "moss", "brick"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [50, 54, 56, 60], [52, 57, 58, 63], [54, 60, 60, 66]],
    fiber: "울 90%, 나일론 10%",
    look: "oat",
    soldOut: [["brick", "S"]],
  }),
  knit({
    id: "brushed-roll",
    name: "브러시드 롤넥",
    category: "pullover",
    price: 198000,
    description:
      "울에 알파카를 섞고 표면을 가볍게 빗어 부드러운 결을 살렸어요. 목 부분은 한 번 접어 입는 길이예요.",
    texture: "brushed",
    colors: ["mustard", "chestnut", "slate"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [49, 53, 57, 61], [51, 56, 59, 64], [53, 59, 61, 67]],
    fiber: "울 70%, 알파카 30%",
    look: "mustard",
  }),
  knit({
    id: "fisher-cardigan",
    name: "피셔맨 카디건",
    category: "cardigan",
    price: 268000,
    description:
      "굵은 골지가 돋보이는 울 100% 카디건이에요. 단추를 잠가 풀오버처럼 입거나 셔츠 위에 걸쳐 입기 좋아요.",
    texture: "rib",
    colors: ["brick", "chestnut", "fog", "ink"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [51, 55, 55, 62], [53, 58, 57, 65], [55, 61, 59, 68]],
    fiber: "울 100%",
    look: "brick",
  }),
  knit({
    id: "waffle-collar",
    name: "와플 칼라 니트",
    category: "pullover",
    price: 178000,
    description: "칼라를 단 와플 니트예요. 재킷 안에 셔츠 대신 입기 좋아요.",
    texture: "waffle",
    colors: ["chestnut", "fog", "ink"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [47, 52, 58, 63], [49, 55, 60, 66], [51, 58, 62, 69]],
    fiber: "울 80%, 면 20%",
    look: "chestnut",
  }),
  knit({
    id: "fine-turtle",
    name: "파인 터틀넥",
    category: "pullover",
    price: 128000,
    description:
      "울에 캐시미어를 섞어 14게이지로 얇게 짰어요. 재킷이나 카디건 안에 받쳐 입기 좋아요.",
    texture: "jersey",
    colors: ["ink", "oat", "brick", "moss"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [38, 44, 60, 61], [40, 47, 62, 64], [42, 50, 64, 67]],
    fiber: "울 85%, 캐시미어 15%",
    look: "ink",
    soldOut: [
      ["moss", "S"],
      ["moss", "M"],
      ["moss", "L"],
    ],
  }),
  knit({
    id: "brushed-cardigan",
    name: "브러시드 카디건",
    category: "cardigan",
    price: 218000,
    description:
      "밑단이 둥글고 총장이 54~57cm로 짧아 허리선이 높은 바지나 치마와 잘 어울려요.",
    texture: "brushed",
    colors: ["moss", "oat", "ink"],
    sizes: ["S", "M"],
    measures: [TOP, [48, 52, 54, 54], [50, 55, 56, 57]],
    fiber: "울 70%, 알파카 30%",
    look: "moss",
  }),
  knit({
    id: "brushed-crew",
    name: "브러시드 크루넥",
    category: "pullover",
    price: 188000,
    description:
      "어깨선을 낮게 잡은 라운드넥 니트예요. 울과 알파카의 부드러운 결을 살렸어요.",
    texture: "brushed",
    colors: ["slate", "mustard", "fog", "brick"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [52, 55, 53, 62], [54, 58, 55, 65], [56, 61, 57, 68]],
    fiber: "울 70%, 알파카 30%",
    look: "slate",
  }),
  knit({
    id: "waffle-vest",
    name: "와플 베스트",
    category: "dress-vest",
    price: 148000,
    description:
      "가슴 단면은 S 51cm, M 54cm예요. 얇은 니트나 셔츠 위에 겹쳐 입기 좋아요.",
    texture: "waffle",
    colors: ["fog", "moss", "oat"],
    sizes: ["S", "M"],
    measures: [
      ["어깨", "가슴 단면", "총장"],
      [42, 51, 58],
      [44, 54, 61],
    ],
    fiber: "울 80%, 면 20%",
    look: "fog",
  }),
  knit({
    id: "rib-muffler",
    name: "립 머플러",
    category: "accessory",
    price: 98000,
    description:
      "폭 28cm, 길이 190cm의 울 머플러예요. 양 끝은 술 없이 반듯하게 마감했어요.",
    texture: "rib",
    colors: ["slate", "mustard", "oat", "chestnut"],
    measures: [
      ["가로", "세로"],
      [28, 190],
    ],
    fiber: "울 100%",
    look: "slate",
  }),
  knit({
    id: "fine-cardigan",
    name: "파인 카디건",
    category: "cardigan",
    price: 138000,
    description: "단추 여덟 개를 모두 잠그면 얇은 풀오버처럼 입을 수 있어요.",
    texture: "jersey",
    colors: ["fog", "slate", "mustard"],
    sizes: ["S", "M", "L"],
    measures: [TOP, [39, 46, 58, 58], [41, 49, 60, 61], [43, 52, 62, 64]],
    fiber: "울 85%, 캐시미어 15%",
  }),
  knit({
    id: "waffle-zip",
    name: "와플 하프집업",
    category: "pullover",
    price: 192000,
    description:
      "울과 면을 섞어 와플 무늬로 짰어요. 지퍼를 끝까지 올리면 목까지 감싸요.",
    texture: "waffle",
    colors: ["ink", "slate", "brick"],
    sizes: ["M", "L"],
    measures: [TOP, [51, 57, 60, 67], [53, 60, 62, 70]],
    fiber: "울 80%, 면 20%",
    look: "zip",
  }),
  knit({
    id: "fine-top",
    name: "파인 립 톱",
    category: "pullover",
    price: 98000,
    description: "쇄골이 살짝 보이는 넓은 목선이에요. 카디건 안에 입기 좋아요.",
    texture: "finerib",
    colors: ["oat", "mustard", "slate", "fog", "chestnut"],
    sizes: ["S", "M"],
    measures: [TOP, [37, 40, 59, 56], [39, 43, 61, 59]],
    fiber: "울 60%, 레이온 40%",
  }),
  knit({
    id: "fine-dress",
    name: "파인 립 원피스",
    category: "dress-vest",
    price: 228000,
    description:
      "가느다란 골지가 세로로 이어지는 일자 원피스예요. 총장은 S 118cm, M 121cm예요.",
    texture: "finerib",
    colors: ["chestnut", "ink"],
    sizes: ["S", "M"],
    measures: [TOP, [37, 41, 60, 118], [39, 44, 62, 121]],
    fiber: "울 60%, 레이온 40%",
    look: "dress",
  }),
  knit({
    id: "cable-beanie",
    name: "케이블 비니",
    category: "accessory",
    price: 58000,
    description:
      "굵은 꽈배기 짜임에 깊이는 23cm예요. 접는 폭에 따라 귀를 덮는 길이를 조절할 수 있어요.",
    texture: "cable",
    colors: ["ink", "mustard", "moss"],
    measures: [
      ["둘레", "깊이"],
      [50, 23],
    ],
    fiber: "울 90%, 나일론 10%",
    look: "ink",
  }),
];

/** 홈 첫 화면의 띠. 조직 사진과 펼쳤을 때 나오는 사람, 아래에 이어지는 그 색 상품이다. */
const STRIPS = ["cable", "brushed", "rib", "waffle"];
export const banners = yarnColors.map(({ id, name, label, color }, index) => ({
  image: `tex-${STRIPS[index % STRIPS.length]}-${id}.webp`,
  openImage: `look-${id}.webp`,
  color: color as string,
  title: name as string,
  text: label as string,
  href: `/yarn?color=${encodeURIComponent(name)}`,
  products: items
    .filter((item) => item.swatches?.some(({ value }) => value === name))
    // 띠에서 입은 옷을 맨 앞에 둔다.
    .toSorted(
      (a, b) =>
        Number(b.images.includes(`look-${id}.webp`)) -
        Number(a.images.includes(`look-${id}.webp`)),
    )
    .map((item) => item.id),
}));

export const stories = [
  {
    image: "still-teasel.webp",
    title: "니트 세탁과 보관",
    text: "티즐은 니트의 결을 빗는 데 쓰던 마른 꽃송이예요. 솔질이 필요한 니트는 결을 따라 한 방향으로 빗어 주세요.",
    href: "/care",
  },
  {
    image: "still-cones.webp",
    title: "실 두께별 짜임 비교",
    text: "얇은 실부터 두꺼운 실까지 같은 배율로 짜임을 비교하고, 원하는 색의 니트를 찾아보세요.",
    href: "/yarn",
  },
];

export const looks: { image: string; title: string; items: string[] }[] = [
  { image: "look-oat.webp", title: "귀리", items: ["cable-crew"] },
  {
    image: "look-slate.webp",
    title: "잿빛 파랑",
    items: ["brushed-crew", "rib-muffler"],
  },
  { image: "look-brick.webp", title: "벽돌", items: ["fisher-cardigan"] },
  {
    image: "look-ink.webp",
    title: "먹",
    items: ["fine-turtle", "cable-beanie"],
  },
  { image: "look-moss.webp", title: "이끼", items: ["brushed-cardigan"] },
  { image: "look-mustard.webp", title: "겨자", items: ["brushed-roll"] },
  { image: "look-fog.webp", title: "안개", items: ["waffle-vest", "fine-top"] },
  { image: "look-chestnut.webp", title: "밤", items: ["waffle-collar"] },
  { image: "look-dress.webp", title: "밤", items: ["fine-dress"] },
  { image: "look-zip.webp", title: "먹", items: ["waffle-zip"] },
];

export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "목이 추운 날",
    items: [
      "rib-muffler",
      "cable-beanie",
      "brushed-roll",
      "waffle-zip",
      "fine-turtle",
    ],
  },
];

export const detailNotice =
  "평소 잘 맞는 제품과 같은 부위의 길이를 비교해 보세요.";
