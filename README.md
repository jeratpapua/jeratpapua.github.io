# jeratpapua.github.io

The open-source page of JERAT Papua (Jaringan Masyarakat Papua), at
[jeratpapua.github.io](https://jeratpapua.github.io). It explains why we work in the
open and presents our public projects.

One static page, `index.html`, with Tailwind CSS from a CDN. There is nothing to build.

## Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publishing

Every push to `main` publishes the whole repository to GitHub Pages
(`.github/workflows/static.yml`).

## Documentation

- [DESIGN.md](DESIGN.md): the design system of JERAT Papua
- [AGENTS.md](AGENTS.md): conventions for anyone, human or AI, changing this page
