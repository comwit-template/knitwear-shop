import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
// Keep links inside this shop; reject protocol-relative and script URLs.
export const storefrontHref = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => /^\/(?!\/)/.test(value) && !/[\\\u0000-\u0020]/.test(value),
    "쇼핑몰 내부 주소를 입력해주세요.",
  );
export const storefrontSchema = z.object({
  banners: z
    .array(
      z.object({
        /** 조직을 가까이 찍은 세로 사진. 홈 첫 화면의 띠가 된다. */
        image: imageSchema,
        /** 띠를 펼치면 나오는 4:5 사진. 비우면 조직만 넓어진다. */
        openImage: imageSchema.optional(),
        /** 휴대폰에서 펼쳤을 때 쓸 더 좁은 세로 사진. 비우면 `openImage` 를 가운데에 맞춰 자른다. */
        mobileImage: imageSchema.optional(),
        alt: z.string().trim().min(1).max(160),
        href: storefrontHref,
        enabled: z.boolean(),
        /** 띠 위에 적는 색 이름. 상품의 색 옵션과 같게 적으면 아래 상품이 그 색으로 나온다. */
        title: z.string().trim().max(60).optional(),
        text: z.string().trim().max(120).optional(),
        /** 실 색. 밝은 색이면 띠의 글자를 먹색으로 바꾼다. */
        color: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .optional(),
        /** 띠를 펼치면 아래에 나오는 상품. */
        productIds: z.array(entityId).max(12).default([]),
      }),
    )
    .max(12)
    .default([]),
  /** 큰 사진과 짧은 글. 홈 아래쪽에 나오고, 관리법으로 이어지는 첫 사진은 관리법 화면 위에도 나온다. */
  stories: z
    .array(
      z.object({
        image: imageSchema,
        title: z.string().trim().min(1).max(40),
        text: z.string().trim().max(200).default(""),
        href: storefrontHref,
      }),
    )
    .max(6)
    .default([]),
  /** 룩. 입은 사진과 그 사진 속 상품. */
  looks: z
    .array(
      z.object({
        image: imageSchema,
        title: z.string().trim().min(1).max(40),
        productIds: z.array(entityId).max(8),
      }),
    )
    .max(24)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
        /** 상품과 함께 놓는 큰 사진. 비우면 상품만 나온다. */
        image: imageSchema.optional(),
      }),
    )
    .max(24)
    .default([]),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type StorefrontView = {
  name: string;
  banners: StorefrontInput["banners"];
  /** 띠에 연결한 판매 중인 상품. 여러 색에 나오는 상품도 한 번만 담는다. */
  shelf: ProductView[];
  stories: StorefrontInput["stories"];
  looks: { image: ImageAsset; title: string; products: ProductView[] }[];
  collections: {
    title: string;
    image?: ImageAsset;
    products: ProductView[];
  }[];
  categories: CategoryView[];
};
export const emptyStorefront = (): StorefrontInput => ({
  banners: [],
  stories: [],
  looks: [],
  collections: [],
});
