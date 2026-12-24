/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import { sampleData } from "@/lib/sample-shop";
import Yarn from "@/services/app/page/yarn";
import { sampleStore } from "../fixtures";

const [first] = sampleData.products;
const meta = {
  id: "shop-yarn",
  title: "쇼핑몰/실로 고르기",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/yarn" } },
    apiMock: { data: sampleStore },
  },
  args: { searchParams: Promise.resolve({}) },
  component: Yarn,
  render: (args) => (
    <TopLevelLayout>
      <Yarn {...args} />
    </TopLevelLayout>
  ),
} satisfies Meta<typeof Yarn>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "고르기 전" };
export const Picked: Story = {
  name: "두께와 색을 고름",
  args: {
    searchParams: Promise.resolve({
      weight: first.detail.yarn!.weight,
      color: first.detail.swatches[0].value,
    }),
  },
};
export const NoMatch: Story = {
  name: "맞는 니트 없음",
  args: { searchParams: Promise.resolve({ color: "없는 색" }) },
};
export const Empty: Story = {
  name: "실 정보를 적은 니트 없음",
  parameters: { apiMock: { mode: "empty" } },
};
