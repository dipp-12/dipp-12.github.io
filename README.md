# Static portfolio

Serve the repository root locally with `python -m http.server 8000 --bind 127.0.0.1` and open [the homepage](http://127.0.0.1:8000/). Root-relative URLs require an HTTP preview.

## Verification

Run `node --test tests/portfolio.test.mjs` and `node --check scripts/portfolio.js` from the root. No package installation is required.

Check both case links and reload each nested URL directly. At desktop and phone widths, verify the diagrams, keyboard focus, menu dismissal, section offsets, CV download and both spend responses. Disable JavaScript and verify navigation and both explanations remain available.

## GitHub Pages

Deploy from the repository root with the existing CNAME. The three HTML documents use `styles/portfolio.css`, `scripts/portfolio.js`, `images/portfolio/` and `public/cv.pdf` directly. The Bootstrap and Sass pipeline, including `styles/main.scss`, is legacy and is not required to build or serve these pages.
