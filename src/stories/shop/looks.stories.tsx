/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Looks from "@/services/app/page/looks";
import { sampleStore } from "../fixtures";

const meta = {
  id: "shop-looks",
  title: "쇼핑몰/룩",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/looks" } },
  },
  render: () => (
    <TopLevelLayout>
      <Looks />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  name: "견본 상점",
  parameters: { apiMock: { data: sampleStore } },
};
export const Empty: Story = { name: "올린 룩 없음" };
