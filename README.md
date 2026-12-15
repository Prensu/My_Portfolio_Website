# Prensu Dangol · Portfolio

A Next.js 16 App Router portfolio with a playable 3D mechanical keyboard, six case studies and a project assistant. Built with React, TypeScript, Three.js, Prisma and SQLite.

## Run the app

Use Node.js 24 LTS and npm. The development and production builds both generate the Prisma client, seed the project catalog, and prepare the assistant's public data.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API key is needed to explore projects or ask the portfolio guide a question.

To verify and serve a production build, stop the dev server, then run these commands.

```sh
npm run build
npm run check
npm test
npm start
```

On a clean checkout, run `npm run content` before standalone tests or type checking. The tests cover the keyboard projection, skill links, project database, public repository activity, conversation context, request validation and model fallback.

## Explore the site

| Route | What you can do |
| --- | --- |
| `/` | Play the keyboard, switch on sound and open a related project. |
| `/projects` | Filter the gallery by Web, AI or Tools. |
| `/projects/[slug]` | Read a case study and follow links to its code, tests and available demo. Try `/projects/yatriko`. |
| `/about` | See the GitHub portrait, background, social profiles and PDF résumé. |
| `/stack?skill=P` | Explore Python and switch technologies using shareable links. |
| `/contact` | Compose an email draft or copy the address. The visitor sends the message in their email app. |

The header and assistant stay mounted across route transitions. The main content animates on pathname changes. Reduced-motion preferences disable the tilt and transitions.

### Keyboard controls

Tap or click a key and follow the link below it. Hover to see its shortcut. On the homepage, use **R** for React, **N** for Next.js, **T** for TypeScript, **P** for Python, **J** for JavaScript, **O** for Node.js, **M** for MongoDB, **W** for Tailwind CSS, **G** for Git, **H** for GitHub, **F** for FastAPI, **S** for Prisma and **K** for TensorFlow. Escape clears the selection. Enter opens the stack unless a link or control has focus. The dial toggles synthesized switch sounds.

`lib/geometry.ts` uses Three.js matrices to project the switch plate, beveled keys and key travel in 3D. `components/Deck.tsx` draws the faces as accessible SVG controls, so the keyboard also works on devices without WebGL. `components/Keyboard.tsx` connects pointer movement, touch, keyboard input and Web Audio.

## Update content

- Edit `prisma/catalog.ts` to update the published projects, `lib/cases.ts` for the case studies and `lib/skills.ts` for the keyboard layout. Keep the project IDs consistent.
- `scripts/content.ts` recreates a disposable SQLite catalog in `.generated/portfolio.db` on each build. It also produces a JSON copy of the public rows for the browser and assistant. Keep permanent data elsewhere. Next.js reads project pages through Prisma at request time.
- Edit `lib/profile.ts` for contact details. The portrait in `public/prensu.jpg` comes from [Prensu’s GitHub profile](https://github.com/Prensu). Replace the résumé PDF in `public/` or regenerate it with Python and ReportLab using `python3 scripts/resume.py` after the content step.
- `GET /api/activity?id=yatriko` checks the public GitHub repository's latest push time. Successful lookups are cached for 15 minutes per server process. If the data is unavailable the page still works.

## Project assistant

`POST /api/chat` accepts JSON such as `{"message":"How does Yatriko Gears handle rentals?"}`. The built-in guide uses the catalog and the current conversation topic. A visitor can clear the chat. The tab stores recent messages in session storage with a two-hour expiry on restore.

For optional Gemini replies, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` and a supported `GEMINI_MODEL` on the server. Keep secrets out of Git. With a key, the server sends the question, recent turns and public portfolio facts to Google. If the model fails, the guide returns a catalog answer. The in-memory request limit applies separately on each instance.

## Hosting

Use a Node.js host with the build command `npm run build` and start command `npm start`. Include dev dependencies during the build. Keep the generated SQLite file and client with the application. For a read-only or distributed environment, use a hosted libSQL database or an equivalent read-only adapter.

This branch needs server rendering, dynamic routes and POST requests. The existing GitHub Pages configuration on main serves static files. Test the app on a Next.js host and retire any legacy Pages workflows before switching the domain.

## Design references

[Safal Kumar Shrestha](https://www.safalkumarshrestha.com.np/) inspired the typography and case-study layout. [Txema Albero](https://txemaalbero.com/) and [his portfolio repository](https://github.com/Txemalon/3d-portfolio) inspired the keyboard interaction. The keyboard model, illustrations and sound synthesis were made for this project. Technology marks come from Simple Icons. Interface icons come from Lucide.
