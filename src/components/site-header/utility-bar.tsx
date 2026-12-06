import { contact } from "@/config/site";

import { FigmaIcon } from "./figma-icon";
import { SocialLinks } from "./social-links";

const UtilityBar = () => {
  return (
    <div className="bg-brand text-brand-foreground">
      <div className="mx-auto flex h-9 w-full max-w-360 items-center justify-between px-4 sm:px-6 md:h-10 lg:h-12 lg:px-15.5 xl:h-14">
        <a
          href={contact.phone.href}
          className="flex items-center gap-2 rounded-sm text-sm font-semibold transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-brand focus-visible:outline-none md:text-base xl:gap-3 xl:text-[22px]"
        >
          <FigmaIcon name="phone" className="h-4 w-auto xl:h-5" />
          <span>{contact.phone.label}</span>
        </a>
        <SocialLinks className="hidden md:flex" />
      </div>
    </div>
  );
};

export { UtilityBar };
