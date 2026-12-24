"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useMobile } from "@comwit/ui";
import { SearchIcon, ShoppingBagIcon } from "lucide-react";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import { useHydrated } from "@/services/app/_components/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";

const MENU = [
  { href: "/products", label: text.products },
  { href: "/yarn", label: text.yarn },
  { href: "/looks", label: text.looks },
  { href: "/care", label: text.care },
];

// Non-tab desktop routes have no mobile back bar. Keep their navigation in the group.
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && !isMobile ? <StoreNavigation /> : null;
}

export function ShopHeader() {
  const { isMobile } = useMobile();
  return <StoreNavigation mobile={isMobile} />;
}

function StoreNavigation({ mobile }: { mobile?: boolean }) {
  return (
    <header className="shop-header">
      {mobile ? (
        <Link href="/products" aria-label={text.searchProducts}>
          <SearchIcon />
        </Link>
      ) : (
        <nav aria-label="쇼핑 메뉴">
          <Suspense fallback={<Menu path="" />}>
            <CurrentMenu />
          </Suspense>
        </nav>
      )}
      <Suspense fallback={<Wordmark />}>
        <CurrentWordmark />
      </Suspense>
      <div className="shop-header-tools">
        {mobile ? (
          <Link href="/cart" aria-label={text.cart}>
            <ShoppingBagIcon />
            <CartCount />
          </Link>
        ) : (
          <>
            <Link href="/account">{text.account}</Link>
            <Link href="/cart">
              {text.cart}
              <CartCount />
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

/** 홈에서는 첫 화면의 큰 이름이 상표를 대신하므로 가운데 이름을 숨긴다. */
function CurrentWordmark() {
  return <Wordmark home={usePathname() === "/"} />;
}

function Wordmark({ home }: { home?: boolean }) {
  return (
    <Link href="/" className="shop-wordmark" data-home={home || undefined}>
      {shopInfo.name}
    </Link>
  );
}

function CurrentMenu() {
  return <Menu path={usePathname() ?? ""} />;
}

function Menu({ path }: { path: string }) {
  return MENU.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
    >
      {label}
    </Link>
  ));
}

/** 담은 개수. 로그인하지 않았거나 비어 있으면 나오지 않는다. */
function CartCount() {
  const hydrated = useHydrated();
  const me = useUser((s) => s.me?.data);
  const cart = useCart((s) => (me ? s.cart.load(me.id).data : null));
  const count = hydrated ? (cart?.items?.length ?? 0) : 0;
  return count > 0 ? <i>{count}</i> : null;
}
