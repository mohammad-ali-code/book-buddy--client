"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, MenuIcon, PhoneIcon, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { contact, visibleNavItems } from "@/config/site";
import { authClient } from "@/lib/better-auth/auth-client";
import { cn } from "@/lib/utils";
import type { HeaderUser } from "@/types/user";

import { AuthActions } from "./auth-actions";
import { isActiveHref } from "./is-active";
import { SocialLinks } from "./social-links";
import { UserAvatar } from "./user-avatar";

type MobileNavProps = {
  user: HeaderUser | null;
};

const MobileNav = ({ user }: MobileNavProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = visibleNavItems(Boolean(user));

  const handleLogout = async () => {
    setOpen(false);
    await authClient.signOut();
    router.replace("/");
    router.refresh();
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Open menu"
            className="lg:hidden"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(20rem,85vw)] data-[side=right]:w-[min(20rem,85vw)]"
      >
        <SheetHeader className="border-b">
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-6 p-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const active = isActiveHref(pathname, item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center rounded-sm px-2 text-base transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        active
                          ? "font-extrabold text-brand-accent"
                          : "font-medium text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Separator />

          {user ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <UserAvatar
                  user={user}
                  sizes="36px"
                  className="ring-1 ring-hairline"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <UserRound className="size-4" aria-hidden />
                My Profile
              </Link>

              <SheetClose
                render={
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-left text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  />
                }
              >
                <LogOut className="size-4" aria-hidden />
                Sign out
              </SheetClose>
            </div>
          ) : (
            <AuthActions
              user={null}
              className="flex-col items-stretch gap-2 [&>a]:justify-center"
            />
          )}

          <Separator />
          <div className="flex flex-col gap-4">
            <a
              href={contact.phone.href}
              className="flex items-center gap-2.5 text-sm font-semibold text-brand transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <PhoneIcon className="size-4" aria-hidden />
              {contact.phone.label}
            </a>
            <SocialLinks className="text-brand" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export { MobileNav };
