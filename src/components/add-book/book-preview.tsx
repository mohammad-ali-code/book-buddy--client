"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

import { isHttpsUrl } from "@/lib/validation/add-book";

type BookPreviewProps = {
  title: string;
  author: string;
  category: string;
  image: string;
  totalCopies: string;
};

const BookPreview = ({
  title,
  author,
  category,
  image,
  totalCopies,
}: BookPreviewProps) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const trimmedImage = image.trim();
  const showsImage =
    isHttpsUrl(trimmedImage) && failedImage !== trimmedImage;

  const copies = Number(totalCopies);
  const copyLabel =
    Number.isInteger(copies) && copies >= 1
      ? `${copies} ${copies === 1 ? "copy" : "copies"} available`
      : "Copies available";

  return (
    <aside className="lg:sticky lg:top-6">
      <div className="overflow-hidden rounded-2xl border border-hairline bg-background shadow-sm">
        <div className="border-b border-hairline px-5 py-3.5">
          <p className="text-xs font-bold tracking-widest text-brand/50 uppercase">
            Live preview
          </p>
        </div>

        <div className="p-5">
          <div className="relative aspect-2/3 overflow-hidden rounded-lg bg-field">
            {showsImage ? (
              <Image
                src={trimmedImage}
                alt=""
                fill
                sizes="(min-width: 1024px) 22rem, 100vw"
                className="object-cover"
                onError={() => setFailedImage(trimmedImage)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-brand/35">
                <BookOpen className="size-10" aria-hidden />
                <span className="px-6 text-center text-xs font-semibold tracking-widest uppercase">
                  Cover preview
                </span>
              </div>
            )}
          </div>

          <h2 className="mt-5 line-clamp-2 text-xl leading-7 font-semibold text-brand">
            {title.trim() || "Your book title"}
          </h2>
          <p className="mt-1.5 text-sm text-brand/70">
            {author.trim() || "Author name"}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">
              {category || "Category"}
            </span>
            <span className="inline-flex items-center rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold text-brand-accent">
              {copyLabel}
            </span>
          </div>

          {failedImage === trimmedImage && trimmedImage ? (
            <p className="mt-4 text-xs font-medium text-destructive">
              That image link did not load. Check the URL and try again.
            </p>
          ) : null}
        </div>
      </div>

      <p className="mt-4 px-1 text-xs leading-6 text-brand/60">
        A tall cover image (roughly 2:3) looks best on the shelf. The preview
        updates as you type.
      </p>
    </aside>
  );
};

export { BookPreview };
