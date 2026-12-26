"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProductView, SkuView } from "@/lib/commerce";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { QuantityStepper } from "@/services/app/_components/quantity-stepper";

const buyable = (sku: SkuView) => sku.active && sku.available > 0;
const has = (sku: SkuView, value?: string) =>
  sku.options.some((option) => option.value === value);

/** 색상, 치수처럼 옵션을 이름별로 나눠 고른다. 색을 바꿔도 고른 치수는 남는다. */
export function Purchase({
  product,
  mobile,
  color,
  onColor,
}: {
  product: ProductView;
  mobile: boolean;
  color?: string;
  onColor?(color: string): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // 보고 있는 사진과 같은 색을 골라 둔 채로 시작한다.
  const [skuId, setSkuId] = useState(
    () =>
      (
        product.skus.find((item) => buyable(item) && has(item, color)) ??
        product.skus.find((item) => has(item, color)) ??
        product.skus.find(buyable)
      )?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  const sku = product.skus.find((item) => item.id === skuId);
  const canBuy = product.skus.some(buyable);
  const most = sku ? Math.min(99, sku.available) : 1;
  const blocked =
    !sku || !buyable(sku) || cart.busy || quantity < 1 || quantity > most;
  const names = [
    ...new Set(
      product.skus.flatMap((item) => item.options.map(({ name }) => name)),
    ),
  ];
  const valueOf = (item: SkuView | undefined, name: string) =>
    item?.options.find((option) => option.name === name)?.value;
  const groups = names.map((name) => ({
    name,
    values: [...new Set(product.skus.flatMap((s) => valueOf(s, name) ?? []))],
  }));
  /** 이 값으로 바꿨을 때의 SKU. 나머지 옵션은 그대로 두고, 그 조합이 없으면 살 수 있는 다른 조합을 찾는다. */
  const skuWith = (name: string, value: string) => {
    const same = product.skus.filter((item) => valueOf(item, name) === value);
    const kept = same.find((item) =>
      names.every(
        (other) =>
          other === name || valueOf(item, other) === valueOf(sku, other),
      ),
    );
    return kept && (buyable(kept) || !same.some(buyable))
      ? kept
      : (same.find(buyable) ?? kept);
  };

  async function submit(buy: boolean) {
    if (!sku || blocked) return;
    if (await cart.actions.add(sku.id, quantity)) {
      setAdded(true);
      setOpen(false);
      if (buy) router.push("/cart");
    }
  }
  const options = (
    <div className="shop-options">
      {product.skus.length > 1 &&
        groups.map(({ name, values }) => (
          <fieldset key={name} disabled={cart.busy}>
            <legend>
              {name} <span>{valueOf(sku, name)}</span>
            </legend>
            <div className="tz-options">
              {values.map((value) => {
                const next = skuWith(name, value);
                const swatch = product.detail.swatches.find(
                  (item) => item.value === value && item.color,
                );
                const out = !product.skus.some(
                  (item) =>
                    buyable(item) &&
                    valueOf(item, name) === value &&
                    // 색은 치수와 상관없이, 치수는 고른 색 안에서 품절을 본다.
                    (swatch || !color || has(item, color)),
                );
                return (
                  <Button
                    key={value}
                    variant="plain"
                    size="none"
                    title={value}
                    aria-label={out ? `${value} 품절` : value}
                    aria-pressed={valueOf(sku, name) === value}
                    data-swatch={swatch ? true : undefined}
                    data-out={out || undefined}
                    disabled={!next || (out && !swatch)}
                    onClick={() => {
                      if (!next) return;
                      setSkuId(next.id);
                      setQuantity(1);
                      setAdded(false);
                      if (swatch) onColor?.(value);
                    }}
                  >
                    {swatch ? (
                      <i style={{ background: swatch.color }} />
                    ) : out ? (
                      `${value} 품절`
                    ) : (
                      value
                    )}
                  </Button>
                );
              })}
            </div>
          </fieldset>
        ))}
      <div className="tz-quantity">
        수량
        <QuantityStepper
          label={product.name}
          value={quantity}
          max={most}
          disabled={!sku || cart.busy}
          onChange={setQuantity}
        />
      </div>
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      {added && !mobile && <Added />}
      {!me ? (
        <Button asChild>
          <Link href="/login">로그인하고 구매하기</Link>
        </Button>
      ) : (
        <div className="shop-purchase-actions">
          <Button
            variant="outline"
            disabled={blocked}
            onClick={() => void submit(false)}
          >
            담기
          </Button>
          <Button disabled={blocked} onClick={() => void submit(true)}>
            {sku && !buyable(sku) ? "품절" : "담고 장바구니 보기"}
          </Button>
        </div>
      )}
    </div>
  );
  return mobile ? (
    <>
      <div className="shop-buy-bar">
        {added ? <Added /> : <span>{product.priceLabel}</span>}
        <Button disabled={!canBuy} onClick={() => setOpen(true)}>
          {!canBuy
            ? "품절"
            : product.skus.length > 1
              ? "옵션 선택"
              : "구매하기"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
          </BottomSheetHeader>
          <div className="min-h-0 overflow-y-auto px-5 pb-6">{options}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  ) : (
    options
  );
}

function Added() {
  return (
    <p role="status" className="tz-added">
      담았습니다. <Link href="/cart">장바구니 보기</Link>
    </p>
  );
}
