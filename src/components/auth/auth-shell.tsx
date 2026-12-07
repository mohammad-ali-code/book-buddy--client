import type { ReactNode } from "react";
import Image from "next/image";

type AuthShellProps = {
  children: ReactNode;
};

const AuthShell = ({ children }: AuthShellProps) => {
  return (
    <section className="w-full bg-brand/5 py-12 lg:py-20">
      <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-15.5">
        <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-hairline bg-background shadow-sm lg:grid-cols-2">
          <aside className="relative hidden min-h-150 bg-brand lg:block">
            <Image
              src="/images/slider/enjoy-reading.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover object-[73%_50%]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-brand/95 via-brand/55 to-brand/15"
            />

            <div className="relative z-10 flex h-full flex-col justify-end p-10 text-brand-foreground">
              <div>
                <p className="text-xs font-bold tracking-widest text-brand-foreground/70 uppercase">
                  Welcome to BookNook
                </p>
                <p className="mt-6 text-4xl leading-12 font-bold">
                  Add a book. Borrow a book. Return a book.
                </p>
              </div>
              <p className="mt-6 text-sm leading-7 text-brand-foreground/75">
                A small online library for readers who share their shelves.
              </p>
            </div>
          </aside>

          <div className="p-6 sm:p-10 lg:p-12">{children}</div>
        </div>
      </div>
    </section>
  );
};

export { AuthShell };
