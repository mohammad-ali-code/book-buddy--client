import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export const site = {
  name: "BookNook",
  tagline: "A small online library",
  description:
    "Browse the shared shelf, add the books you own, borrow a title for a few days, and return it when you are done.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Only visible to signed-in users. */
  authOnly?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

export const footer = {
  line: "A small online library for readers who share their shelves.",
  /** Static so the footer can be prerendered. Bump this each January. */
  copyrightYear: 2026,
} as const;

export const contact = {
  email: {
    label: "hello@booknook.com",
    href: "mailto:hello@booknook.com",
  },
  phone: {
    label: "+1 (555) 010-2030",
    href: "tel:+15550102030",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "All Books", href: "/books" },
  { label: "Add Book", href: "/add-book", authOnly: true },
  { label: "My Books", href: "/my-books", authOnly: true },
  { label: "My Borrows", href: "/my-borrows", authOnly: true },
];

export const socials: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: FaLinkedinIn },
  { label: "X", href: "https://x.com", icon: FaXTwitter },
];

/**
 * Private nav items stay hidden until BetterAuth is wired up. Pass the real
 * session state as soon as the auth provider lands.
 */
const visibleNavItems = (isAuthenticated: boolean) =>
  navItems.filter((item) => !item.authOnly || isAuthenticated);

export { visibleNavItems };
