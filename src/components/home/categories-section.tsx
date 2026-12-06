"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { categoriesSection } from "@/config/home";

import { CategoryCard } from "./category-card";
import { SectionHeading } from "./section-heading";

const CategoriesSection = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const { eyebrow, title, description, categories, cta } = categoriesSection;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };

    update();
    track.addEventListener("scroll", update, { passive: true });

    const observer = new ResizeObserver(update);
    observer.observe(track);
    Array.from(track.children).forEach((child) => observer.observe(child));

    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card ? card.offsetWidth + gap : track.clientWidth;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      aria-labelledby="categories-heading"
      className="w-full bg-background py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-15.5">
        <div className="grid gap-8 lg:grid-cols-[528fr_707fr] lg:gap-19.75">
          <div>
            <SectionHeading
              id="categories-heading"
              eyebrow={eyebrow}
              title={title}
            />

            <div className="mt-9.5 flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous categories"
                aria-controls="categories-track"
                disabled={atStart}
                onClick={() => scrollByCard(-1)}
                className="flex size-12.5 items-center justify-center rounded-full border border-hairline bg-background text-brand transition-colors hover:border-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:text-muted-foreground/50 disabled:hover:border-hairline"
              >
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next categories"
                aria-controls="categories-track"
                disabled={atEnd}
                onClick={() => scrollByCard(1)}
                className="flex size-12.5 items-center justify-center rounded-full bg-brand-accent text-brand-foreground transition-colors hover:bg-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground/50"
              >
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>

          <p className="text-lg leading-8 font-medium text-brand/70">
            {description}
          </p>
        </div>

        <ul
          ref={trackRef}
          id="categories-track"
          aria-label="Top categories"
          tabIndex={0}
          className="mt-13.25 flex snap-x snap-mandatory gap-8.5 overflow-x-auto overscroll-x-contain focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => (
            <li
              key={category.title}
              className="w-full shrink-0 snap-start sm:w-[calc((100%-2.125rem)/2)] lg:w-[calc((100%-4.25rem)/3)]"
            >
              <CategoryCard {...category} />
            </li>
          ))}
        </ul>

        <div className="mt-10.25 flex justify-center">
          <Link
            href={cta.href}
            className="inline-flex h-15.25 items-center gap-3 rounded-[7px] border border-brand px-8.75 text-base tracking-widest text-brand uppercase transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {cta.label}
            <ArrowRight className="size-4.5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export { CategoriesSection };
