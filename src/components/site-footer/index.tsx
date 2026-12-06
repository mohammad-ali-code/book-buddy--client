import { Mail, Phone } from "lucide-react";

import { Logo } from "@/components/site-header/logo";
import { SocialLinks } from "@/components/site-header/social-links";
import { contact, site } from "@/config/site";

const SiteFooter = () => {
  // Kept static so the footer can be prerendered. Bump this each January.
  const year = 2026;

  return (
    <footer className="border-t-2 border-hairline bg-background">
      <div className="mx-auto w-full max-w-360 px-4 py-12 sm:px-6 lg:px-15.5 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8">
          <div className="flex flex-col items-start gap-4">
            <Logo />
            <p className="max-w-sm text-base leading-8 text-brand/70">
              {site.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase">
              Contact
            </h2>
            <a
              href={contact.email.href}
              className="inline-flex w-fit items-center gap-2.5 rounded-sm text-base text-brand/70 transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {contact.email.label}
            </a>
            <a
              href={contact.phone.href}
              className="inline-flex w-fit items-center gap-2.5 rounded-sm text-base text-brand/70 transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Phone className="size-4 shrink-0" aria-hidden />
              {contact.phone.label}
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-bold tracking-widest text-brand uppercase">
              Follow us
            </h2>
            <SocialLinks className="text-brand" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 text-sm text-brand/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Built for readers who share their shelves.</p>
        </div>
      </div>
    </footer>
  );
};

export { SiteFooter };
