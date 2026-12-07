export const heroSlides = [
  {
    eyebrow: "Discover",
    title: "A World of Stories, Waiting for You.",
    text: "Explore a growing collection of books, discover new favorites, and find your next great read.",
    cta: { label: "Browse Books", href: "/books" },
    image: "/images/slider/discover-books.webp",
  },
  {
    eyebrow: "Borrow",
    title: "Your Next Favorite Book Is Just a Borrow Away.",
    text: "Find the books you have been wanting to read and borrow them with ease — no need to own every title.",
    cta: { label: "Browse Books", href: "/books" },
    image: "/images/slider/borrow-books.webp",
  },
  {
    eyebrow: "Read",
    title: "Make Time for a New Adventure.",
    text: "From timeless classics to exciting new discoveries, pick up a book and settle in for a good read.",
    cta: { label: "Browse Books", href: "/books" },
    image: "/images/slider/enjoy-reading.webp",
  },
] as const;

export const howItWorksSection = {
  eyebrow: "How it works",
  title: "Borrowing a Book Takes Three Steps",
  steps: [
    {
      title: "Find a Book",
      text: "Browse the shelves by category and open any title to read its full details.",
    },
    {
      title: "Borrow It",
      text: "Confirm the borrow from the book's page and the book is saved to your account.",
    },
    {
      title: "Return It When You're Done",
      text: "Mark it returned from My Borrows and it goes back on the shelf for the next reader.",
    },
  ],
  cta: { label: "Browse Books", href: "/books" },
} as const;

export const categoriesSection = {
  eyebrow: "Browse by shelf",
  title: "Explore our top categories",
  description:
    "From exam-ready textbooks to bedtime stories, the shelves are grouped so you can find your next read in seconds. Pick a category, open a book, and borrow it for a few days.",
  cta: { label: "View all books", href: "/books" },
  categories: [
    {
      title: "Higher Education",
      description:
        "Reference titles and course companions for university-level study.",
      image: "/images/categories/higher-education.png",
    },
    {
      title: "Management Books",
      description:
        "Leadership, strategy, and finance reads for the working professional.",
      image: "/images/categories/management-books.png",
    },
    {
      title: "Engineering Books",
      description:
        "Practical guides and core theory across every engineering discipline.",
      image: "/images/categories/engineering-books.png",
    },
    {
      title: "Fiction",
      description:
        "Novels and short stories to disappear into for an afternoon.",
      image: "/images/categories/fiction.jpg",
    },
    {
      title: "Children's Books",
      description:
        "Picture books and early readers for the youngest borrowers.",
      image: "/images/categories/childrens-books.jpg",
    },
    {
      title: "History",
      description:
        "Accounts of the people, places, and events that shaped today.",
      image: "/images/categories/history.jpg",
    },
  ],
} as const;
