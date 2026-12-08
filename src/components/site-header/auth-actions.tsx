import Link from "next/link";

import { cn } from "@/lib/utils";
import type { HeaderUser } from "@/types/user";

import { UserMenu } from "./user-menu";

type AuthActionsProps = {
  user: HeaderUser | null;
  className?: string;
};

const AuthActions = ({ user, className }: AuthActionsProps) => {
  if (user) {
    return (
      <div className={cn("flex items-center", className)}>
        <UserMenu user={user} />
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Link
        href="/sign-in"
        className="inline-flex h-9.5 items-center rounded-[7px] border border-brand px-4 text-[13px] font-semibold tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Sign in
      </Link>
      <Link
        href="/sign-up"
        className="inline-flex h-9.5 items-center rounded-[7px] bg-brand px-4 text-[13px] font-semibold tracking-[0.12em] text-brand-foreground uppercase transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Sign up
      </Link>
    </div>
  );
};

export { AuthActions };
