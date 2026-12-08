# BookNook — A Small Online Library

BookNook is a small online library where readers share the books they own. Browse the shelf, add a title, borrow a book for a few days, and return it when you are finished.

## Live site

> Add the deployed URL here once the site is hosted (for example `https://booknook.vercel.app`).

## Features

- **Browse the whole shelf** — every book is shown in a responsive card grid with its cover, title, author, and category.
- **Add your own books** — upload a cover to imgbb, choose a category, and add a short description.
- **Borrow and return** — borrow a book from its details page and return it from your borrows table.
- **Personal dashboard** — see only the books you added, edit them, or delete them behind a confirmation modal.
- **Secure accounts** — sign up and sign in with email or Google, and keep private pages behind a session check.

## Tech stack

- Next.js (App Router) and React
- TypeScript
- Tailwind CSS and shadcn/ui
- BetterAuth with the MongoDB adapter
- Express and MongoDB API

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint
