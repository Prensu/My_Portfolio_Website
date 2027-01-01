# Prensu Dangol · Portfolio

A one-page Next.js portfolio built with React, TypeScript, Three.js, Prisma and SQLite. The persistent menu uses native links to #home, #projects, #about, #stack and #contact. Section links also work from case studies. Old section URLs have a link and a client-side redirect to the correct anchor.

## Keyboard

Press a physical shortcut, click a key or tap it on a phone. The mechanical keyboard plays optional switch sounds and displays the shortcut and technology name. Escape clears the selection. Clicking keys never opens a project. The dial toggles sound. The board respects reduced motion and ignores keystrokes while typing a message.

The skill list lives in `lib/skills.ts`. The model uses Three.js matrices in `lib/geometry.ts` and SVG faces in `components/Deck.tsx`. The keyboard and project list are independent. The Stack section uses the same icons plus LangChain and Streamlit. Each tool has a project example in `lib/examples.ts`. The share image and portfolio example use `public/portfolio.jpg`, a 1200 × 630 screenshot of the homepage.

## Develop

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For standalone checks on a fresh checkout, run `npm run content` first, then `npm run check` and `npm test`. The content step recreates a disposable SQLite database and a public JSON catalog from `prisma/catalog.ts`. Case studies use `lib/cases.ts`. Edit profile links in `lib/profile.ts`. The contact form opens an email draft for the visitor to send.

The header, About and assistant all use Prensu’s uploaded two-page CV in `public/Prensu_dangol_cv.pdf`. When replacing the PDF, check its contents and update the integrity test in `tests/portfolio.test.ts` to the new file's SHA-256.

## Assistant

The portfolio guide opens from the Ask button in the header. It answers from the public catalog and remembers recent messages in session storage for up to two hours on restore. Visitors can clear the chat. Server deployments have optional Gemini support. To enable it on a Node host, set `GEMINI_API_KEY` and `GEMINI_MODEL` on the server. With a key, the server sends the question, recent turns and portfolio data to the provider. Keep credentials out of Git. The local guide handles service interruptions.

## Design

[Safal Kumar Shrestha](https://www.safalkumarshrestha.com.np/) inspired the typography and case studies. [Txema Albero](https://txemaalbero.com/) and [his portfolio project](https://github.com/Txemalon/3d-portfolio) inspired the keyboard. The keyboard model and sound synthesis were created for this portfolio. The project gallery takes inspiration from [Brittany Chiang’s featured projects](https://github.com/bchiang7/v4) and [developerFolio](https://github.com/saadpasta/developerFolio). Technology marks come from Simple Icons and interface icons from Lucide.

## Project screenshots

The gallery and case studies share the screens listed in `lib/cases.ts`. Store WebP captures in `public/work`. The first screen is the cover and must be a desktop capture. Optional phone images are named `<id>-mobile.webp`. Record each image's pixel size as `w` and `h` so the page can reserve its space before it loads. The tests compare these values with the files. The first project in the active filter gets a wide slot. Its optional `crop` in `lib/cases.ts` selects the region of the cover to show there, as source-pixel `[x, y, width, height]` values for wide and narrow layouts. The viewer opens on the screen the visitor clicked and supports the arrow keys and Escape. The gallery defaults to AI. Link to Web dev with `/?work=web#projects` and to All with `/?work=all#projects`. Demo links come from `prisma/catalog.ts`.

Shikali Threads, Yatriko Gears, Blazibyte and AI Code Reviewer were captured on their public deployments. Lending Policy Assistant, Loan Quote Assistant, DocChat, Audio Noise Cleaner and Handwritten Digit Recognizer were captured from local runs of their project code.

## Publish to prensu.com.np

Run `npm run build:pages` for the GitHub Pages export. The build stages a copy without the two server-only API routes, checks each navigation target, compares the résumé and verifies all published case studies. Deploy only `.pages-build/out`. The Pages workflow runs the build and checks on pushes to main. GitHub Pages should use GitHub Actions as the publishing source and retain the existing custom domain.

The Pages version answers questions in the browser. It skips the server activity feed and makes no Gemini requests. For the full server version run `npm run build` and `npm start` on a Node host.
