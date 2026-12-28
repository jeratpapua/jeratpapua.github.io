# Working on jeratpapua.github.io

Conventions for anyone changing this page, human or AI. What it is and how to preview it
is in [README.md](README.md).

## Everything here is public

- The repository is public, and every push to `main` publishes all its files. Push only
  when asked to.
- Never add secrets, internal addresses, or data about staff or communities.

## Page

- One file, `index.html`, without a build step. Keep it that way unless asked.
- File addresses start with `/assets/`, so preview through a local server, not by opening
  the file.
- The page is in English. List only projects whose repository is public, and describe them
  as they are. Do not invent results, figures or partners.
- When the title or description changes, change the Open Graph and Twitter tags too.

## Design

- [DESIGN.md](DESIGN.md) is the design system of JERAT Papua. This page follows its
  **Site** look; read it before changing anything visible. The file is a copy: the
  original is in the `jeratpapua` repository, so change it there first.
- The current page is older than DESIGN.md: it uses the typeface Inter and black buttons.
  Follow DESIGN.md for what you add; restyle the whole page only when asked.
- Check it on a phone, about 390 px wide, and with the keyboard.

## Wording

- Always "JERAT" in capitals, and "JERAT Papua" for the organisation. In full: "Jaringan
  Masyarakat Papua", in English "Papuan People's Network".
- Commit messages are in English, with `feat:`, `fix:`, `docs:` or `chore:`.
