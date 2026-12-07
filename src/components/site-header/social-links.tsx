import { socials } from "@/config/site";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  className?: string;
};

const SocialLinks = ({ className }: SocialLinksProps) => {
  return (
    <ul className={cn("flex items-center gap-4 xl:gap-9", className)}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex rounded-sm opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
          >
            <Icon className="size-4 xl:size-5" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
};

export { SocialLinks };
