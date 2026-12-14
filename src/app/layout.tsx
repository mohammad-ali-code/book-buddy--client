import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { headers } from "next/headers";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "@/components/ui/sonner";
import { site } from "@/config/site";
import { auth } from "@/lib/better-auth/auth";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export const instant = false;

const RootLayout = async ({ children }: LayoutProps<"/">) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const clientSession = session
    ? { ...session, session: { ...session.session, token: "" } }
    : null;

  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader session={clientSession} />
        {children}
        <SiteFooter />
        <Toaster position="top-right" />
      </body>
    </html>
  );
};

export default RootLayout;
