import {
  formatMoney,
  formatOptions,
  formatPriceRange,
  type CategoryView,
  type ProductView,
  type SkuOption,
} from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  banners,
  categories as groups,
  detailNotice,
  items,
  looks,
  pictureSize,
  sections,
  stories,
  type SampleItem,
} from "./items";

const STOCK = 20;
const address = (file: string) => `/sample/${file}`;
function picture(file: string): ImageAsset {
  const [width, height] = pictureSize(file);
  return {
    url: address(file),
    width,
    height,
    thumb: address(file.replace(".webp", "-s.webp")),
  };
}

const categories: CategoryView[] = groups.map(({ id, name, image }) => ({
  id,
  slug: id,
  name,
  image: picture(image),
}));

/** 옵션마다 값을 모두 곱한다. 옵션이 없으면 빈 조합 하나다. */
const combine = (options: SampleItem["options"] = []) =>
  options.reduce<SkuOption[][]>(
    (rows, { name, values }) =>
      rows.flatMap((row) => values.map((value) => [...row, { name, value }])),
    [[]],
  );

const products: ProductView[] = items.map((item) => {
  const skus = combine(item.options).map((options, index) => {
    const key = options.map((option) => option.value).join("/");
    const available = item.soldOut?.includes(key) ? 0 : STOCK;
    // DB 는 코드순으로 돌려주므로 두 자리로 맞춰야 옵션 순서가 견본과 같다.
    const code = `${item.id}-${String(index + 1).padStart(2, "0")}`;
    return {
      id: code,
      code,
      options,
      optionLabel: formatOptions(options),
      price: item.price,
      priceLabel: formatMoney(item.price),
      onHand: available,
      reserved: 0,
      available,
      active: true,
    };
  });
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.description,
    categoryId: item.category,
    status: "active",
    statusLabel: "판매 중",
    images: item.images.map(picture),
    detail: {
      scenes: (item.scenes ?? []).map((scene) => ({
        ...scene,
        image: picture(scene.image),
      })),
      swatches: (item.swatches ?? []).map(({ image, texture, ...swatch }) => ({
        ...swatch,
        ...(texture ? { texture: picture(texture) } : {}),
        ...(image ? { image: address(image) } : {}),
      })),
      facts: (item.facts ?? []).map(([name, value]) => ({ name, value })),
      table: item.table ?? { title: "", columns: [], rows: [] },
      yarn: item.yarn ?? null,
      notice: detailNotice,
    },
    skus,
    priceLabel: formatPriceRange(skus.map((sku) => sku.price)),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));
const pick = (ids: string[]) => ids.flatMap((id) => productById.get(id) ?? []);

const home: StorefrontView = {
  name: shopInfo.name,
  categories,
  banners: banners.map(
    ({ image, openImage, title, products: ids, ...banner }) => ({
      ...banner,
      image: picture(image),
      openImage: picture(openImage),
      alt: `${title}색 니트`,
      title,
      productIds: ids,
      enabled: true,
    }),
  ),
  shelf: pick([...new Set(banners.flatMap((banner) => banner.products))]),
  stories: stories.map((story) => ({ ...story, image: picture(story.image) })),
  looks: looks.map(({ image, title, items }) => ({
    image: picture(image),
    title,
    products: pick(items),
  })),
  collections: sections.map(({ title, image, items }) => ({
    title,
    ...(image ? { image: picture(image) } : {}),
    products: pick(items),
  })),
};

/** 화면, 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter(
      (product) =>
        (!filter.categoryId || product.categoryId === filter.categoryId) &&
        compact(product.name).includes(search),
    );
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
