import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/PageFrame";
import { BusinessSolutionsPageView } from "@/components/sections/BusinessSolutionsPageView";
import { getProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Business Solutions | WineFriend",
  description:
    "Wine products and customisation for wineries, wine producers, hotels, restaurants, hospitality, corporate gifting, and bulk supply enquiries.",
};

export default async function BusinessSolutionsPage() {
  const products = await getProducts();

  return (
    <PageFrame>
      <BusinessSolutionsPageView products={products} />
    </PageFrame>
  );
}
