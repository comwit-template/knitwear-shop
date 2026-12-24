import type { StorefrontAPI } from "@/services/app/api/storefront";
import type { MockData } from "../data";
import { mockApi } from "../runtime";

const active = (db: MockData, ids: string[]) =>
  ids.flatMap((id) =>
    db.products.filter(
      (product) => product.id === id && product.status === "active",
    ),
  );

export const storefront = {
  find: mockApi<StorefrontAPI["find"]>((db) => ({
    name: db.settings.name,
    banners: db.storefront.banners.filter((banner) => banner.enabled),
    shelf: active(db, [
      ...new Set(
        db.storefront.banners.flatMap(({ enabled, productIds }) =>
          enabled ? productIds : [],
        ),
      ),
    ]),
    stories: db.storefront.stories,
    looks: db.storefront.looks.map(({ productIds, ...look }) => ({
      ...look,
      products: active(db, productIds),
    })),
    categories: db.categories,
    collections: db.storefront.collections
      .map(({ productIds, ...section }) => ({
        ...section,
        products: active(db, productIds),
      }))
      .filter((section) => section.products.length > 0),
  })),
} satisfies StorefrontAPI;
