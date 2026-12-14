"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  ADD_BOOK_CATEGORIES,
  DESCRIPTION_MAX,
  DESCRIPTION_MIN,
  isBookCategory,
  validateAddBook,
  type AddBookField,
  type AddBookFieldErrors,
  type AddBookValues,
} from "@/lib/validation/add-book";
import { cn } from "@/lib/utils";
import type { BookDraft } from "@/types/book";

import { BookPreview } from "./book-preview";

type AddBookFormProps = {
  user: {
    name: string;
    email: string;
  };
};

const emptyValues: AddBookValues = {
  title: "",
  author: "",
  category: "",
  image: "",
  description: "",
  totalCopies: "1",
};

const fieldOrder: AddBookField[] = [
  "title",
  "author",
  "category",
  "image",
  "description",
  "totalCopies",
];

const fieldClassName =
  "h-12.5 w-full rounded-[7px] border border-hairline bg-field px-4 text-base text-brand transition-colors placeholder:text-field-placeholder focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 focus-visible:outline-none";

const textareaClassName =
  "min-h-35 w-full resize-y rounded-[7px] border border-hairline bg-field px-4 py-3 text-base text-brand transition-colors placeholder:text-field-placeholder focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/15 focus-visible:outline-none";

const readOnlyFieldClassName =
  "h-12.5 w-full rounded-[7px] border border-hairline bg-field/60 px-4 text-base text-brand/70";

const invalidFieldClassName =
  "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/15";

const labelClassName = "text-sm font-semibold text-brand";

const errorClassName = "text-xs font-medium text-destructive";

const hintClassName = "text-xs text-brand/60";

const AddBookForm = ({ user }: AddBookFormProps) => {
  const [values, setValues] = useState<AddBookValues>(emptyValues);
  const [errors, setErrors] = useState<AddBookFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: AddBookField, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      const next = { ...previous };
      delete next[field];
      return next;
    });
    setFormError(null);
  };

  const focusFirstInvalid = (fieldErrors: AddBookFieldErrors) => {
    const firstInvalid = fieldOrder.find((field) => fieldErrors[field]);

    if (!firstInvalid) {
      return;
    }

    formRef.current
      ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      ?.focus();
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    
  };

  const descriptionLength = values.description.trim().length;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start"
    >
      <div className="rounded-2xl border border-hairline bg-background p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="book-title" className={labelClassName}>
              Book Title
            </label>
            <input
              id="book-title"
              name="title"
              type="text"
              autoComplete="off"
              placeholder="The Name of the Wind"
              value={values.title}
              onChange={(event) => updateField("title", event.target.value)}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "title-error" : undefined}
              className={cn(
                fieldClassName,
                errors.title && invalidFieldClassName,
              )}
            />
            {errors.title ? (
              <p id="title-error" role="alert" className={errorClassName}>
                {errors.title}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="book-author" className={labelClassName}>
              Author Name
            </label>
            <input
              id="book-author"
              name="author"
              type="text"
              autoComplete="off"
              placeholder="Patrick Rothfuss"
              value={values.author}
              onChange={(event) => updateField("author", event.target.value)}
              aria-invalid={Boolean(errors.author)}
              aria-describedby={errors.author ? "author-error" : undefined}
              className={cn(
                fieldClassName,
                errors.author && invalidFieldClassName,
              )}
            />
            {errors.author ? (
              <p id="author-error" role="alert" className={errorClassName}>
                {errors.author}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="book-category" className={labelClassName}>
              Category
            </label>
            <div className="relative">
              <select
                id="book-category"
                name="category"
                value={values.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
                aria-invalid={Boolean(errors.category)}
                aria-describedby={
                  errors.category ? "category-error" : undefined
                }
                className={cn(
                  fieldClassName,
                  "appearance-none pr-11",
                  !values.category && "text-field-placeholder",
                  errors.category && invalidFieldClassName,
                )}
              >
                <option value="" disabled>
                  Select a category
                </option>
                {ADD_BOOK_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-brand/50"
              />
            </div>
            {errors.category ? (
              <p id="category-error" role="alert" className={errorClassName}>
                {errors.category}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="book-copies" className={labelClassName}>
              Total Copies
            </label>
            <input
              id="book-copies"
              name="totalCopies"
              type="number"
              inputMode="numeric"
              min={1}
              max={99}
              step={1}
              value={values.totalCopies}
              onChange={(event) =>
                updateField("totalCopies", event.target.value)
              }
              aria-invalid={Boolean(errors.totalCopies)}
              aria-describedby={
                errors.totalCopies
                  ? "copies-hint copies-error"
                  : "copies-hint"
              }
              className={cn(
                fieldClassName,
                errors.totalCopies && invalidFieldClassName,
              )}
            />
            <p id="copies-hint" className={hintClassName}>
              How many copies can readers borrow.
            </p>
            {errors.totalCopies ? (
              <p id="copies-error" role="alert" className={errorClassName}>
                {errors.totalCopies}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="book-image" className={labelClassName}>
              Book Image
            </label>
            <input
              id="book-image"
              name="image"
              type="url"
              autoComplete="url"
              placeholder="https://i.ibb.co/..."
              value={values.image}
              onChange={(event) => updateField("image", event.target.value)}
              aria-invalid={Boolean(errors.image)}
              aria-describedby={
                errors.image ? "image-hint image-error" : "image-hint"
              }
              className={cn(
                fieldClassName,
                errors.image && invalidFieldClassName,
              )}
            />
            <p id="image-hint" className={hintClassName}>
              A direct https link to the cover image, hosted on imgbb or
              postimage.
            </p>
            {errors.image ? (
              <p id="image-error" role="alert" className={errorClassName}>
                {errors.image}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="book-description" className={labelClassName}>
                Short Description
              </label>
              <span className={hintClassName}>
                {descriptionLength}/{DESCRIPTION_MAX}
              </span>
            </div>
            <textarea
              id="book-description"
              name="description"
              rows={5}
              placeholder="What is the book about, and why is it worth borrowing?"
              value={values.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description
                  ? "description-hint description-error"
                  : "description-hint"
              }
              className={cn(
                textareaClassName,
                errors.description && invalidFieldClassName,
              )}
            />
            <p id="description-hint" className={hintClassName}>
              A few sentences, between {DESCRIPTION_MIN} and {DESCRIPTION_MAX}{" "}
              characters.
            </p>
            {errors.description ? (
              <p
                id="description-error"
                role="alert"
                className={errorClassName}
              >
                {errors.description}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="book-owner-name" className={labelClassName}>
              User Name
            </label>
            <input
              id="book-owner-name"
              type="text"
              value={user.name}
              readOnly
              aria-readonly="true"
              className={readOnlyFieldClassName}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="book-owner-email" className={labelClassName}>
              User Email
            </label>
            <input
              id="book-owner-email"
              type="email"
              value={user.email}
              readOnly
              aria-readonly="true"
              className={readOnlyFieldClassName}
            />
          </div>
        </div>

        <div className="mt-5 border-t border-hairline pt-5">
          <p className={hintClassName}>
            The book is added under your account, and readers will see your name
            and email on its details page.
          </p>

          {formError ? (
            <p role="alert" className={cn(errorClassName, "mt-3")}>
              {formError}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 inline-flex h-12.5 w-full items-center justify-center gap-2 rounded-[7px] bg-brand-accent px-6 text-sm font-semibold tracking-widest text-brand-foreground uppercase transition-colors hover:bg-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Adding book…
              </>
            ) : (
              "Add Book"
            )}
          </button>
        </div>
      </div>

      <BookPreview
        title={values.title}
        author={values.author}
        category={values.category}
        image={values.image}
        totalCopies={values.totalCopies}
      />
    </form>
  );
};

export { AddBookForm };
