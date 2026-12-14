import type { BookCategory } from "@/types/book";

const ADD_BOOK_CATEGORIES: readonly BookCategory[] = [
  "Fiction",
  "Science",
  "History",
  "Kids",
  "Others",
];

const TITLE_MIN = 2;
const TITLE_MAX = 120;
const AUTHOR_MIN = 2;
const AUTHOR_MAX = 80;
const DESCRIPTION_MIN = 20;
const DESCRIPTION_MAX = 600;
const COPIES_MIN = 1;
const COPIES_MAX = 99;

type AddBookValues = {
  title: string;
  author: string;
  category: string;
  image: string;
  description: string;
  totalCopies: string;
};

type AddBookField = keyof AddBookValues;

type AddBookFieldErrors = Partial<Record<AddBookField, string>>;

const isHttpsUrl = (value: string) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

const isBookCategory = (value: string): value is BookCategory =>
  (ADD_BOOK_CATEGORIES as readonly string[]).includes(value);

const validateAddBook = (values: AddBookValues): AddBookFieldErrors => {
  const errors: AddBookFieldErrors = {};
  const title = values.title.trim();
  const author = values.author.trim();
  const image = values.image.trim();
  const description = values.description.trim();
  const copies = Number(values.totalCopies);

  if (title.length < TITLE_MIN) {
    errors.title = "Enter the book title.";
  } else if (title.length > TITLE_MAX) {
    errors.title = `Keep the title under ${TITLE_MAX} characters.`;
  }

  if (author.length < AUTHOR_MIN) {
    errors.author = "Enter the author's name.";
  } else if (author.length > AUTHOR_MAX) {
    errors.author = `Keep the author under ${AUTHOR_MAX} characters.`;
  }

  if (!isBookCategory(values.category)) {
    errors.category = "Choose a category.";
  }

  if (!image) {
    errors.image = "Add a link to the cover image.";
  } else if (!isHttpsUrl(image)) {
    errors.image = "Enter an https image URL, for example https://i.ibb.co/...";
  }

  if (description.length < DESCRIPTION_MIN) {
    errors.description = `Add a short description (at least ${DESCRIPTION_MIN} characters).`;
  } else if (description.length > DESCRIPTION_MAX) {
    errors.description = `Keep the description under ${DESCRIPTION_MAX} characters.`;
  }

  if (
    !values.totalCopies.trim() ||
    !Number.isInteger(copies) ||
    copies < COPIES_MIN ||
    copies > COPIES_MAX
  ) {
    errors.totalCopies = `Enter a whole number between ${COPIES_MIN} and ${COPIES_MAX}.`;
  }

  return errors;
};

export {
  ADD_BOOK_CATEGORIES,
  AUTHOR_MAX,
  COPIES_MAX,
  COPIES_MIN,
  DESCRIPTION_MAX,
  DESCRIPTION_MIN,
  isBookCategory,
  isHttpsUrl,
  TITLE_MAX,
  TITLE_MIN,
  validateAddBook,
};
export type { AddBookField, AddBookFieldErrors, AddBookValues };
