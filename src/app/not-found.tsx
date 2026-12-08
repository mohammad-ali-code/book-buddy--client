import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "BookNook | Page not found" },
  description: "The page you are looking for does not exist on BookNook.",
};

const NotFound = () => {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-15.5">
      <div className="flex max-w-xl flex-col items-center text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
          <BookOpen className="size-8" aria-hidden />
        </span>
        <p className="mt-6 text-sm font-bold tracking-widest text-brand-accent uppercase">
          404 — Page not found
        </p>
        <h1 className="mt-3 text-[32px] leading-11 font-bold text-brand">
          This shelf is empty
        </h1>
        <p className="mt-4 text-lg leading-8 text-brand/70">
          The page you are looking for has moved, or it never existed. Head back
          home and pick up another story.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-3 rounded-[7px] border border-brand px-6 text-sm font-semibold tracking-widest text-brand uppercase transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export { NotFound };
export default NotFound;
