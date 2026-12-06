import type { Metadata } from "next";

import { CategoriesSection } from "@/components/home/categories-section";

export const metadata: Metadata = {
  title: { absolute: "BookNook | A Small Online Library" },
  description:
    "Browse the BookNook shelves, add the books you own, and borrow a title for a few days.",
};

const Home = () => (
  <main className="flex-1">
    <CategoriesSection />
  </main>
);

export default Home;
