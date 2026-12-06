"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { Separator } from "@/components/ui/separator";
import { visibleNavItems } from "@/config/site";
import { cn } from "@/lib/utils";

import { isActiveHref } from "./is-active";

type PrimaryNavProps = {
  isAuthenticated: boolean;
};

const PrimaryNav = ({ isAuthenticated }: PrimaryNavProps) => {
  const pathname = usePathname();
  const navItems = visibleNavItems(isAuthenticated);

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center justify-center gap-4 py-1 xl:gap-6">
        {navItems.map((item, index) => {
          const active = isActiveHref(pathname, item.href);

          return (
            <Fragment key={item.href}>
              {index > 0 ? (
                <li aria-hidden className="flex items-center">
                  <Separator
                    orientation="vertical"
                    className="h-4 bg-divider xl:h-4.5"
                  />
                </li>
              ) : null}
              <li>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-sm text-[13px] font-medium tracking-[0.08em] uppercase transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    "xl:text-sm xl:tracking-widest",
                    active
                      ? "font-extrabold text-brand-accent"
                      : "text-foreground hover:text-brand",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </nav>
  );
};

export { PrimaryNav };
