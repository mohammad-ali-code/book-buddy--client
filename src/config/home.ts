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
