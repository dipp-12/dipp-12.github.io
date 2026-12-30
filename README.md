# Static portfolio

## Local preview

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost:8000](http://localhost:8000). The checked-in CSS and Bootstrap 5.3.1 bundle work without npm.

## Styles

In a clean checkout with Node.js and npm, run `npm ci` to install Bootstrap and Dart Sass. Run `npm run build` to compile `styles/main.scss` to `styles/main.css` without a source map. Use `npm run watch` or its alias `npm run scss` to rebuild on changes.

## GitHub Pages

In Settings → Pages, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Publish the compiled CSS and the contents of `vendor/` alongside `index.html`. This static deployment does not run npm. Rebuild the CSS locally before publishing SCSS changes.
