# Dromni Website

This is a static website with shared layout assets and page-specific HTML.

It does not require Node, React, Vue, or another application framework.

## Structure

- `index.html`: home page
- `about-the-company/`: company profile
- `platforms/`: overview of the three major product platforms
- `our-team/`: leadership profiles
- `dr400/`, `drf180/`, `du1100/`: product pages
- `privacy/`: privacy policy
- `site.css`: all site layout, color, typography, and responsive styles
- `site.js`: shared header, footer, mobile menu, and current year
- `images/`: existing site media

## Editing

Edit page content in the relevant `index.html` file. Edit shared navigation or footer content in `site.js`. Edit shared visual styles and responsive breakpoints in `site.css`.

The header uses `position: sticky` and remains in normal document flow. Anchor targets use a shared scroll offset so page content does not appear underneath the navigation.

The site uses absolute `/...` asset paths, so preview it through a local web server rather than opening files with `file://`.

## Large Media

The `images/0/` directory contains large MP4 background videos. The home page currently uses:

- `images/0/24574314/02-AnOMRqenYqndDenm0uQtFA.mp4`

Other exported videos remain in the media directory for future use.

## Local Preview

From the repository root:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Cloudflare Workers

The site is deployed as static Worker assets using `wrangler.jsonc`.

- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Root directory: repository root

No `build-cloudflare.sh` file is required.
