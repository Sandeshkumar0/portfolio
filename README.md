# Sandesh Kumar Portfolio

A static personal portfolio featuring a project gallery, contact information and a downloadable résumé. It uses HTML, CSS and vanilla JavaScript.

![Sandesh Kumar portfolio homepage](docs/images/readme-preview.jpg)

## Run locally

With Python installed, start a static server from the repository root.

```sh
python -m http.server 8000
```

Open http://localhost:8000. Edit [index.html](index.html) to update the content, [css/style.css](css/style.css) for styling and [js/main.js](js/main.js) for interactions.

## What is included

- About, project gallery and contact sections with in-page navigation.
- Downloadable résumé and animated hero introduction.
- Light/dark toggle and project-link hover feedback.
- CSS animations and Typed.js loaded through a CDN.

## File map

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page sections, navigation and profile content |
| [css/style.css](css/style.css) | Styles and theme rules |
| [js/main.js](js/main.js) | Typing animation, theme toggle and link interaction |
| [assets/](assets/) | Résumé and static assets |

This is an early static portfolio, not the newer Next.js portfolio or 3D résumé. No packages or backend are needed; Google Fonts and Typed.js require network access. Check navigation, dark mode and résumé link after editing.
