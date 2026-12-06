import Link from "next/link";

import { site } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

/**
 * The artwork is not available yet, so the mark stays as a blank placeholder
 * circle. The wordmark next to it carries the BookNook name.
 */
const Logo = ({ className }: LogoProps) => {
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn(
        "flex shrink-0 items-center gap-2.5 rounded-full transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        className,
      )}
    >
      <span
        aria-hidden
        className="size-9.5 shrink-0 rounded-full bg-muted-strong md:size-10.5 xl:size-13.5"
      />
      <span className="text-lg font-bold tracking-tight text-brand md:text-xl xl:text-2xl">
        {site.name}
      </span>
    </Link>
  );
};

export { Logo };
