import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import Yarn from "@/services/app/page/yarn";

export const metadata = buildMetadata({
  title: storefrontText.yarn,
  description: "실의 두께와 색을 고르면 맞는 니트가 나와요.",
  path: "/yarn",
});

export default function Page({ searchParams }: PageProps<"/yarn">) {
  return <Yarn searchParams={searchParams} />;
}
