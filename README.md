# Quizorama — Little Orbit

A small, child-friendly quiz and puzzle game for curious learners around ages 6–8. It runs in a browser, works offline, and needs no build step or dependencies.

## Play

Open `index.html` in a browser to play in English. Use the language selector to switch to German or Albanian.

For local hosting, run a static web server from this directory:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Activities

- **Number Nebula** — counting, arithmetic, comparisons, and number stories
- **Word Woods** — letters, words, rhymes, and missing-letter puzzles
- **Pattern Planet** — continue visual patterns
- **Wonder World** — sort pictures into groups
- **Odd One Out** — find the picture that does not belong
- **Picture Logic** — find pictures that belong together
- **Shape Station** — match shapes by form and color using drag-and-drop or taps
- **Memory Moon** — flip cards to find matching pairs

Quiz missions randomly select five questions from each activity's pool. Shape Station selects five matches from 40 shape-and-color combinations; Memory Moon selects five pairs from 40 card choices.

## Languages and files

- `index.html` — English page
- `de.html` — German page
- `sq.html` — Albanian page
- `locales/` — translated interface text and quiz content
- `pool-builder.js` — builds the randomized quiz and activity pools
- `app.js` — shared game behavior
- `app.css` — shared responsive styles and dark/light themes

## Hosting

The project is static and can be hosted by any static web host. For GitHub Pages, publish the repository's `main` branch from its root directory.
