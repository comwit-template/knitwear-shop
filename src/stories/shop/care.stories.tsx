/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import Care from "@/services/app/page/care";
import { sampleStore } from "../fixtures";

const meta = {
  id: "shop-care",
  title: "쇼핑몰/관리법",
  parameters: {
    nextjs: { appDirectory: true, navigation: { pathname: "/care" } },
  },
  render: () => (
    <TopLevelLayout>
      <Care />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  name: "견본 상점",
  parameters: { apiMock: { data: sampleStore } },
};
export const Empty: Story = {
  name: "적은 세탁법 없음",
  parameters: { apiMock: { mode: "empty" } },
};
