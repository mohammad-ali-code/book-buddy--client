"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, MenuIcon, PhoneIcon, UserRound } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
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
import { signOut } from "@/lib/auth-client";
import { getInitials } from "@/lib/initials";
import { cn } from "@/lib/utils";
import type { HeaderUser } from "@/types/user";

import { AuthActions } from "./auth-actions";
import { isActiveHref } from "./is-active";
import { SocialLinks } from "./social-links";

type MobileNavProps = {
  user: HeaderUser | null;
};

const MobileNav = ({ user }: MobileNavProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const navItems = visibleNavItems(Boolean(user));

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <Sheet>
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
                    <SheetClose
                      render={
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-sm px-2 text-base transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                            active
                              ? "font-extrabold text-brand-accent"
                              : "font-medium text-foreground",
                          )}
                        />
                      }
                    >
                      {item.label}
                    </SheetClose>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Separator />

          {user ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  {user.image ? <AvatarImage src={user.image} alt="" /> : null}
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </div>

              <SheetClose
                render={
                  <Link
                    href="/profile"
                    className="flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  />
                }
              >
                <UserRound className="size-4" aria-hidden />
                My Profile
              </SheetClose>

              <SheetClose
                render={
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex min-h-11 items-center gap-2.5 rounded-sm px-2 text-left text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  />
                }
              >
                <LogOut className="size-4" aria-hidden />
                Logout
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
