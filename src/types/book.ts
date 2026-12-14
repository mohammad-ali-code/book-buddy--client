type BookCategory = "Fiction" | "Science" | "History" | "Kids" | "Others";

type BookDraft = {
  title: string;
  author: string;
  category: BookCategory;
  image: string;
  description: string;
  totalCopies: number;
  availableCopies: number;
  ownerName: string;
  ownerEmail: string;
  createdAt: string;
};

export type { BookCategory, BookDraft };
