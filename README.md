# Independent Game Development Team — Website
Plain HTML/CSS/JS. No build step, no framework.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000

## Structure
- `index.html` page skeleton · `css/styles.css` all styling and theme colors (top of file)
- `js/content.js` ALL text (EN/AR), team, games, contact links · `js/main.js` language, theme, menu, reveals
- `assets/images/team/` suhaib / ahmed / moatoaz `.webp` (640×640) · `assets/images/games/` the two concept arts (1280×720)

## Replace images / edit text
Overwrite a file with the same name (keep the square / 16:9 shape), or change the `img` path in `js/content.js`. Edit any wording, tags, aliases, or accent colors in `js/content.js`.

## Add studio name and logo later
In `js/content.js` set `studio:{name:"Your Name",logo:"assets/images/logo.svg"}`. Header, footer, copyright and page title update automatically. Put the logo file in `assets/images/`.

## Contact links
In `js/content.js` → `contact`, set `url` (e.g. `mailto:you@example.com` or a profile link). Empty ones show "Coming soon".

## Fonts
Google Fonts (Space Grotesk, Inter, Cairo, Press Start 2P) load from the `<link>` in `index.html`. Press Start 2P is used ONLY for member names; Arabic names use Cairo (no readable Arabic pixel font is bundled). For fully offline/self-hosted fonts, download the woff2 files and replace that link with `@font-face` rules.

## Publish (all need your own account and approval; nothing has been published)
Free static hosts: Cloudflare Pages, Netlify, GitHub Pages, Vercel. Easiest: drag this folder onto Netlify Drop or Cloudflare Pages "Upload assets".

## Custom .com domain
Buy a domain separately (Namecheap, Cloudflare Registrar, Porkbun, ~$10–15/yr). In your host's dashboard choose "Add custom domain", then add the DNS records it shows (usually a CNAME for `www` and A/ALIAS for the root). HTTPS is automatic and DNS can take minutes to hours. No domain has been bought or connected.
