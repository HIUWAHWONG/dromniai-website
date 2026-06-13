# About the Company

This project is a static website export built from an HTML/CSS/JS page builder.

## What it is

- A static site with `index.html` as the main entry point.
- Uses bundled JavaScript under `webcard/static/` and `webcard/vendor/`.
- Assets are served from static folders like `images/`, `css/`, and `js/`.
- No `package.json` or build tool configuration is present in the root.

## Large video assets

The site includes MP4 background/video files in `images/0/...`.

Known large video files:
- `images/0/23853478/001-yN33_3Ei0z_3b0Vyg36QLg.mp4` ~ 44 MB
- `images/0/24574314/02-AnOMRqenYqndDenm0uQtFA.mp4` ~ 23 MB
- `images/0/23852866/ba05ea657d08b46c3fc886c50bde23e3-xOr8flurH9E7xbLQGGkgzQ.mp4` ~ 18 MB

## How to preview locally

From the project root run:

```bash
cd /Users/sky-hawk/Downloads/about-the-company
python3 -m http.server 8000
```

Then open in your browser:

```
http://127.0.0.1:8000/
```

> Do not rely on `file://` preview because the site uses absolute `/...` paths for assets.

## Notes

- This is a static website, not a Node/React/Vue/Next/Laravel application.
- The home page loads from `index.html` and the rest of the pages are in subfolders like `dr400/`, `drf180/`, `du1100/`, `our-team/`, and `privacy/`.
