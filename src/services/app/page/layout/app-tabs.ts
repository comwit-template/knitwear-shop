import { CameraIcon, HouseIcon, UserRoundIcon } from "@comwit/ui/icons";
import { ShirtIcon, SwatchBookIcon } from "lucide-react";
import type { AppTab } from "@/lib/components/ui/tab-bar";
import { storefrontText as text } from "@/lib/ui-text";

/**
 * The single tab definition, passed to <AppShell tabs={APP_TABS}> in layout/client.tsx.
 * Array order controls tab order and transition direction; do not duplicate this list.
 * Each tab corresponds to a page.tsx under src/app/(app)/(top-level)/.
 */
export const APP_TABS: readonly AppTab[] = [
  { href: "/", label: "홈", icon: HouseIcon },
  { href: "/products", label: text.products, icon: ShirtIcon },
  { href: "/yarn", label: text.yarn, icon: SwatchBookIcon },
  { href: "/looks", label: text.looks, icon: CameraIcon },
  { href: "/account", label: "마이", icon: UserRoundIcon },
];

/** Tab hrefs in order, for custom rules: appTransitions(APP_TAB_PATHS, { transitions }). */
export const APP_TAB_PATHS: readonly string[] = APP_TABS.map((tab) => tab.href);
