# viswaroop.dev

Personal site and writing archive, built with Astro and Tailwind CSS. The design borrows from road signage: each piece of work is shown as a fork, with the route taken and the one left behind.

## Local development

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

The development server prints its local address (normally http://127.0.0.1:4321).

```sh
npm run build
npm run preview
```

## Content

- `src/data/decisions.ts`: the decisions shown on the homepage and the work page. Set `taken` to `null` for an open question.
- `src/content/blog/`: Markdown posts. A `description` in the front matter appears in post lists and link previews.
- `src/pages/`: home, work, writing, about, now, consulting, and 404.
- `src/lib/posts.ts`: post sorting, dates, reading time, topics, and related posts.
- `src/styles/global.css`: colors, type, and layout, including dark mode.
- `public/og.png`: the default image for shared links.

A topic appears as a filter once two posts use it. RSS is the only subscription option, and no email addresses are collected. The agent walkthrough is a simulation. Fonts are self-hosted, and there is no tracking.

## Publishing

Pushing to `main` deploys to https://viswaroop.dev through GitHub Pages.
