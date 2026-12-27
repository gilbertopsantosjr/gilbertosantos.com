# gilbertosantos.com

The company site for Gilberto Santos: AI consulting, software and training.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3 and three.js. Contact messages go through Resend, with Cloudflare Turnstile as the spam check.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Test it

```bash
npm run typecheck
npm test             # unit tests
npm run build && npm run test:e2e   # browser tests, against the production build
```

The first time, run `npx playwright install chromium`.

## Where things are

| Path | What it holds |
|---|---|
| `app/(site)/` | The three pages, and the layout that adds the header and footer. The folder name is not part of the address |
| `app/components/` | One file per section, plus the header, footer and contact form |
| `app/components/ScrollStory.tsx` | Loads the 3D scene and connects it to the scroll position |
| `app/components/scroll-story/scene.ts` | The three.js scene |
| `app/components/WorkDemo.tsx` | The use cases, in the `CASES` list |
| `app/globals.css` | Colors, type and section styles |
| `app/lib/contact.ts` | Topics shared by the form and the API |
| `app/lib/metadata.ts` | Titles, canonical links and Open Graph data |
| `app/api/contact/route.ts` | Checks and sends contact messages |
| `docs/academy/spec.md` | The plan for the online academy |

## Environment variables

| Name | Needed for |
|---|---|
| `RESEND_API_KEY` | Sending contact messages |
| `TURNSTILE_SECRET_KEY` | Checking the spam token in production |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Showing the spam check |
| `CONTACT_TO`, `CONTACT_FROM` | Optional, to change the addresses |

## Rules for the text

- The site speaks to the buyer ("you") about their problems and the solutions.
- 10x is a target backed by published examples, never a promise.
- Published results keep their source link, and the note that says the companies are not clients.
- The 3D scene is decoration. The site has to work without WebGL and with reduced motion.
