import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Care from "@/services/app/page/care";

export const metadata = buildMetadata({
  title: storefrontText.care,
  description: "실의 두께에 맞춰 빨고, 말리고, 접어 두는 법.",
  path: "/care",
});

export default function Page() {
  return <Care />;
}
