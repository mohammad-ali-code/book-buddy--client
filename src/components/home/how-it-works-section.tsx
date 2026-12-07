import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { howItWorksSection } from "@/config/home";

import { SectionHeading } from "./section-heading";

const HowItWorksSection = () => {
  const { eyebrow, title, steps, cta } = howItWorksSection;

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="w-full bg-brand/5 py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-15.5">
        <SectionHeading
          id="how-it-works-heading"
          eyebrow={eyebrow}
          title={title}
          centered
        />

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 lg:gap-8.5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <span
                aria-hidden
                className="flex size-14 items-center justify-center rounded-full bg-brand text-xl font-bold text-brand-foreground"
              >
                {index + 1}
              </span>
              <h3 className="mt-6 text-2xl leading-9 font-semibold text-brand">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-base leading-8 text-brand/70">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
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

export { HowItWorksSection };
