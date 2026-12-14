import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AddBookForm } from "@/components/add-book/add-book-form";
import { auth } from "@/lib/better-auth/auth";

export const metadata: Metadata = {
  title: { absolute: "BookNook | Add Book" },
  description:
    "Add a book to the BookNook shelf so other readers can borrow it.",
};

const AddBookPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/sign-in");
  }

  return (
    <main className="flex-1">
      <section className="w-full bg-brand/5 py-12 lg:py-20">
        <div className="mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-15.5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-sm font-bold tracking-widest text-brand-accent uppercase">
              <span aria-hidden className="h-0.5 w-8.25 bg-brand-accent" />
              <span>Share your shelf</span>
            </div>
            <h1 className="mt-3 text-[32px] leading-11 font-bold text-brand">
              Add a book
            </h1>
            <p className="mt-3 text-base leading-8 text-brand/70">
              Add a title you own so other readers can borrow it. The cover,
              title, author, and category appear on the shelf right away.
            </p>
          </div>

          <AddBookForm
            user={{ name: session.user.name, email: session.user.email }}
          />
        </div>
      </section>
    </main>
  );
};

export default AddBookPage;
