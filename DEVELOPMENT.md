# Development

How to run, change and publish this site. It is a static site, built with
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). The design follows
[DESIGN.md](DESIGN.md); the conventions are in [AGENTS.md](AGENTS.md).

## Getting started

You need [Node.js](https://nodejs.org) 22.23.4 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

Then open `http://localhost:4321`.

| Command | Action |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Check types and build the site to `dist/` |
| `pnpm preview` | Preview the built site locally |

| To change | Edit |
| --- | --- |
| Blog posts | `src/content/blog/` |
| Reasons for open source | `src/data/reasons.ts` |
| Title, description and addresses | `src/data/site.ts` |
| Favicons and share preview | `public/assets/` |

## Writing a blog post

Add a Markdown file to `src/content/blog/`. Its name becomes the address:
`my-first-post.md` is published at `/blog/my-first-post/`.

```md
---
title: The title of the post
description: One or two sentences for the list and for shared links.
date: 2026-12-29
draft: true
---

The text, in Markdown. Start headings with `##`.
```

- `author` is optional; without it, the post is signed by JERAT Papua.
- With `draft: true` the post shows up with `pnpm dev`, but is not on the site. The file
  itself is public as soon as it is pushed. Remove the line to publish the post.
- Put images beside the post and add them with `![What is in the image](./photo.jpg)`.

## Publishing

Work on `main`. Every push to it starts `.github/workflows/static.yml`, which builds the
site and sends the result to the branch `gh-pages`. GitHub Pages publishes that branch.

Do not edit `gh-pages` by hand: every deployment replaces it. In the settings of the
repository, Pages must stay on "Deploy from a branch", `gh-pages`, `/ (root)`.
