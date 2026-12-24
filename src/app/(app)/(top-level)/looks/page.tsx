import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Looks from "@/services/app/page/looks";

export const metadata = buildMetadata({
  title: storefrontText.looks,
  description: "여덟 가지 실로 뜬 니트를 색마다 입어 봤어요.",
  path: "/looks",
});

export default function Page() {
  return <Looks />;
}
