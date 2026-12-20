# 2026 Wrapped

Static site (HTML + CSS + JS). No server or PHP needed.

## Put it online with GitHub Pages
1. Create a new GitHub repository and upload everything in this folder (keep `index.html` at the top level).
2. Go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Preview on your computer
Run `python -m http.server 8000` (or `npx serve`) inside this folder and open http://localhost:8000/.
Opening `index.html` by double-click also works.

## Edit
- Title, month colors and each month's photo list live in `js/data.js`.
- Photos are in `photos/<month>/`. To add one, copy the file in and add its file name to that month's `photos` list.
