import type { Metadata } from "next";

import { CategoriesSection } from "@/components/home/categories-section";
import { HeroSlider } from "@/components/home/hero-slider";
import { HowItWorksSection } from "@/components/home/how-it-works-section";

export const metadata: Metadata = {
    title: { absolute: "BookNook | A Small Online Library" },
    description:
        "Browse the BookNook shelves, add the books you own, and borrow a title for a few days.",
};

const Home = () => (
    <main className="flex-1">
        <h1 className="sr-only">BookNook — a small online library</h1>
        <HeroSlider />
        <CategoriesSection />
        <HowItWorksSection />
    </main>
);

export default Home;
