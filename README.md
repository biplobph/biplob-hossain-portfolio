# Md Biplob Hossain — Academic Portfolio

Static site (HTML/CSS/JS, no build step), adapted from the vCard personal-portfolio template (MIT licence, see LICENSE).

## Deploy on Vercel
1. Push this folder to a GitHub repository (index.html must be at the repo root).
2. On vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**.

Or with the CLI from this folder: `npx vercel --prod`

## Editing
- Content: `index.html` (sections: About, Resume, Publications, Research, Contact)
- Theme additions: `assets/css/academic.css` (base theme: `assets/css/style.css`)
- Photo: `assets/images/avatar.jpg` (sidebar), `assets/images/portrait.jpg` (social preview)
- New publication: copy one `<li class="pub-item ...">` block; set `data-category` to the year (2024–2026) or `earlier`.
