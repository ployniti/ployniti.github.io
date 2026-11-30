# Ploy Nitipiyaroj

Professional portfolio at **https://ployniti.github.io/**. A responsive, buildless GitHub Pages site using HTML, CSS, and a small amount of JavaScript.

## Content sources

- The latest **Ploy Nitipiyaroj Resume.pdf**, supplied November 29, 2026, is authoritative for titles, dates, education, skills, and career accomplishments. The downloadable `resume.pdf` is an unchanged copy.
- The supplied LinkedIn export supplements the resume with operational analytics and dashboard context: https://www.linkedin.com/in/ploynitipiyaroj/
- The application tracker informs the target roles and Bay Area interest. Application statuses, employer targets, outreach notes, and tracker access are not part of this public site.
- Public work: https://github.com/ployniti/smart-home-devices and https://medium.com/@ploynitipiyaroj/ethical-implications-of-ai-through-ai-generated-arts-fc74f94b26ea

Resume details take precedence over inconsistent LinkedIn dates and education. The data-flow illustrations describe the work conceptually; they do not expose internal architecture or company data.

## Preview

Serve this directory with any static server, for example `python -m http.server 4173 --bind 127.0.0.1`. Open http://127.0.0.1:4173/.

## Publish and maintain

GitHub Pages should serve the root of the `main` branch. No build step, package installation, API key, or form service is needed. `.nojekyll` enables plain static serving.

### Update the downloadable resume

1. Replace the single file **`resume.pdf` in the repository root** with the new PDF, keeping that exact filename.
2. Commit and push the replacement to `main` (or upload the replacement through GitHub).
3. GitHub Pages publishes the replacement. Every resume link uses this same file; no HTML edits, link changes, or build commands are needed.

The prominent **Download resume** button and the contact section both download it as `Ploy-Nitipiyaroj-Resume.pdf`. **Read the full resume** opens that same PDF for viewing. If a browser temporarily shows the old PDF after deployment, refresh it to clear its cached copy.

Replacing the PDF updates the resume download. The page’s biography and experience are maintained separately in `index.html`.

### Portrait and layout

`assets/ploy-portrait.webp` is an optimized copy of the supplied photo. The portrait framing is controlled with CSS in `styles.css`; the photo itself has not been retouched. The opening data illustration is retained, followed by a compact introduction, selected contributions, career history, technical skills, and code and writing links.

Navigation follows the page’s reading order. Section links move keyboard focus to their destination headings, Escape closes the mobile menu and restores button focus, and every navigation link remains visible when JavaScript is unavailable. The layout respects reduced-motion preferences.

Edit `index.html` for page content, `styles.css` for design, and `script.js` for navigation and the email copy action. Google Fonts are optional; local font fallbacks keep the page readable if they are unavailable.
Personal Website
