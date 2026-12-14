"use client";

import {
  authClient,
  useSession,
  type ClientSession,
} from "@/lib/better-auth/auth-client";
import { toHeaderUser } from "@/types/user";

import { AuthActions } from "./auth-actions";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { PrimaryNav } from "./primary-nav";
import { UtilityBar } from "./utility-bar";

type SiteHeaderProps = {
  session?: ClientSession | null;
};

const SiteHeader = ({ session: serverSession = null }: SiteHeaderProps) => {
  authClient.hydrateSession(serverSession);

  const { data: clientSession, isPending, isRefetching } = useSession();
  const session = isPending && !isRefetching ? serverSession : clientSession;
  const effectiveUser = toHeaderUser(session?.user);

  return (
    <header className="w-full border-b-2 border-hairline bg-background shadow-sm">
      <UtilityBar />

      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-15.5">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3 md:gap-4 md:py-4 xl:py-4.5">
          <Logo className="col-start-1 justify-self-start" />

          <PrimaryNav isAuthenticated={Boolean(effectiveUser)} />

          <div className="col-start-3 flex items-center justify-end gap-2 justify-self-end">
            <AuthActions user={effectiveUser} className="hidden md:flex" />
            <MobileNav user={effectiveUser} />
          </div>
        </div>
      </div>
    </header>
  );
};

export { SiteHeader };
