# MindWallet web

Home, Content, Learn and About in React (Vite + Motion).
All 41 articles are included; the finance app is still the live site's own page.

## Run it

    npm install
    npm run dev

`npm run build` puts the files to upload in `dist/`.

## Where things are

- `src/pages/`: one file per page
- `src/content/`: the text of each article
- `src/content/`: the text of each article
- `src/content/`: the text of each article
- `src/content/`: the text of each article
- `src/content/`: the text of each article
- `src/articles.js`: article lists for Content and Learn
- `src/data.js`: homepage topics, articles and links
- `src/components/`: one file per section
- `src/components/art.jsx`: cover illustrations
- `src/styles.css`: colours and layout for both themes

## Adding animation

Wrap an element in `<Reveal>` to fade it up on scroll. For anything else,
use `motion` from `motion/react`.
