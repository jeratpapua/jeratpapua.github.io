# Working on jeratpapua.github.io

Conventions for anyone changing this page, human or AI. What it is, is in
[README.md](README.md); how to run and publish it, in [DEVELOPMENT.md](DEVELOPMENT.md).

## Everything here is public

- The repository is public, and every push to `main` builds the site and publishes it
  through the branch `gh-pages`. Push only when asked to, and never edit `gh-pages`.
- Never add secrets, internal addresses, or data about staff or communities.

## Page

- An Astro site with Tailwind CSS and pnpm, set up like the `links` repository. The home
  page is `src/pages/index.astro`; the reasons and site details are in `src/data/`.
- Blog posts are Markdown files in `src/content/blog/`; see DEVELOPMENT.md. The home page shows
  the latest three. Do not change the file name of a published post: it is the address.
- Files in `public/` keep their address, such as `/assets/images/preview.png`. Images and
  ornaments used by the page itself are in `src/assets/`.
- Run `pnpm build` before you finish: it also checks the types.
- The site is in English. List only projects whose repository is public, and describe them
  as they are. Do not invent results, figures or partners.
- The title and description, also for Open Graph and Twitter, come from `src/data/site.ts`,
  and for a post from its own first lines.
  When the look changes, renew `public/assets/images/preview.png` (1200 × 630).

## Design

- [DESIGN.md](DESIGN.md) is the design system of JERAT Papua. This page follows its
  **Site** look; read it before changing anything visible. The file is a copy: the
  original is in the `jeratpapua` repository, so change it there first.
- Check it on a phone, about 390 px wide, and with the keyboard.

## Wording

- Always "JERAT" in capitals, and "JERAT Papua" for the organisation. In full: "Jaringan
  Masyarakat Papua", in English "Papuan People's Network".
- Commit messages are in English, with `feat:`, `fix:`, `docs:` or `chore:`.
