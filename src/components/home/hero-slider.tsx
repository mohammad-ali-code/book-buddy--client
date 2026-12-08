"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  A11y,
  Autoplay,
  Keyboard,
  Navigation,
  Pagination,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { heroSlides } from "@/config/home";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const swiperStyle = {
  "--swiper-navigation-color": "#ffffff",
  "--swiper-navigation-size": "16px",
  "--swiper-pagination-color": "#ed553b",
  "--swiper-pagination-bullet-inactive-color": "#ffffff",
  "--swiper-pagination-bullet-inactive-opacity": "0.55",
  "--swiper-pagination-bullet-width": "8px",
  "--swiper-pagination-bullet-height": "8px",
  "--swiper-pagination-bottom": "1.5rem",
} as CSSProperties;

const HeroSlider = () => {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section aria-label="Featured books" className="w-full bg-brand">
      <Swiper
        modules={[A11y, Autoplay, Keyboard, Navigation, Pagination]}
        loop
        speed={reduceMotion ? 0 : 600}
        autoplay={
          reduceMotion
            ? false
            : {
                delay: 6000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        pagination={{ clickable: true }}
        navigation
        keyboard={{ enabled: true }}
        a11y={{
          prevSlideMessage: "Previous slide",
          nextSlideMessage: "Next slide",
          paginationBulletMessage: "Go to slide {{index}}",
        }}
        style={swiperStyle}
        className="hero-swiper h-[clamp(27.5rem,42vw,37.5rem)] w-full"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.title} className="relative">
            <Image
              src={slide.image}
              alt=""
              fill
              sizes="100vw"
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              className="object-cover object-center"
            />

            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/15"
            />

            <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-360 items-center px-4 pt-8 pb-20 sm:px-6 lg:px-15.5">
              <div className="pointer-events-auto flex w-full max-w-2xl flex-col text-center lg:text-left">
                <div className="flex items-center justify-center gap-3 text-sm font-bold tracking-widest text-white uppercase lg:justify-start">
                  <span aria-hidden className="h-0.5 w-8.25 bg-brand-accent" />
                  <span>{slide.eyebrow}</span>
                </div>

                <h2 className="mt-4 text-[32px] leading-10 font-bold text-white sm:text-4xl sm:leading-13 lg:text-5xl lg:leading-15">
                  {slide.title}
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/85 sm:text-lg lg:mx-0">
                  {slide.text}
                </p>

                <Link
                  href={slide.cta.href}
                  className="mt-8 inline-flex h-12.5 items-center gap-2.5 self-center rounded-[7px] bg-brand-accent px-7 text-sm font-semibold tracking-widest text-brand-foreground uppercase transition-colors hover:bg-brand focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:h-13.25 lg:self-start"
                >
                  {slide.cta.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export { HeroSlider };
