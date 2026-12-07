import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/PageFrame";
import { WineToursPageView } from "@/components/sections/WineToursPageView";

export const metadata: Metadata = {
  title: "Nashik Wine Tours & Experiences | WineFriend",
  description: "Explore curated Nashik Valley winery visits and personalised small-group wine tourism experiences.",
};

export default function WineToursPage() {
  return (
    <PageFrame>
      <WineToursPageView />
    </PageFrame>
  );
}
