# Anish Jha — Personal Website

**Live site: [anishjha.dev](https://anishjha.dev)**

The source for my personal portfolio: a single-page Next.js site covering my experience, projects, education, and volunteer work, plus an AI chat that answers questions about my background from my resume.

## About me

I'm a Computer Science student at Rutgers University–New Brunswick, graduating May 2027, with minors in Data Science and Business Administration. I'm a full-stack engineer working mostly in Python, Java, TypeScript, and React, and I'm looking for full-time software engineering roles.

[Resume](https://anish-jha-personal-site.s3.us-east-1.amazonaws.com/Anish_Jha_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/anishjha1) · [GitHub](https://github.com/anishj29) · [Email](mailto:anishj2900@gmail.com)

### Experience

| Company | Role | Dates |
|---------|------|-------|
| Wells Fargo | SWE Intern | May 2026 – Aug 2026 |
| PSEG | IT Intern | Jun 2025 – Aug 2025 |
| Nao Now | Operations Intern | May 2024 – Sep 2024 |
| Movement Labs | Frontend Web Developer Intern | Jun 2024 – Aug 2024 |
| Fiverr | Freelance Full-Stack Web Developer | Dec 2021 – May 2024 |
| Vact | Co-Founder & Technology Lead | Jan 2022 – Dec 2022 |
| Ensemble Education | Frontend Web Developer | Nov 2020 – May 2021 |

I've also volunteered as Director of Technology and Policy at Snuggles for Children since September 2020.

### Projects and awards

- **[Compound AI](https://www.usecompound.dev/)** (featured): a trading-focused platform with 40+ active users that generates personalized investment plans. I co-build it, focusing on the retrieval pipeline and the guardrails that cut hallucinations by 18%. React, Python, Gemini, Tailwind CSS.
- **[Rememb-AR](https://devpost.com/software/rememb-ar)**: an iOS AR app, built at HackPrinceton, that helps people with Alzheimer's reconnect with memories. Swift, ARKit, Firebase, Gemini, Python.
- **[PDF Library](https://pdf-library.vercel.app/)**: an online library for high school students with annotation and chapter summaries. Vue, Bootstrap, Firebase.
- **Personal Website**: this repository.
- **1st place, HackRU 2024**: a heat-map web app analyzing the overlap between poverty and pollution data.

## Tech stack

| Area | Technology |
|------|------------|
| Framework | Next.js 15 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3.4, with design tokens and custom styles in `app/globals.css` |
| Fonts | Newsreader (display) and IBM Plex Sans (body) self-hosted in `app/fonts/` via `next/font/local` |
| AI chat | Vercel AI SDK 6, Gemini 2.5 Flash, `gemini-embedding-001` |
| Vector search | Pinecone |
| Rate limiting | `@upstash/ratelimit` with `@vercel/kv` |
| Media | AWS S3 (profile photo, resume PDF, project screenshot) |
| Hosting and analytics | Vercel, Vercel Analytics |

## Getting started

You need Node.js 24 (see `.nvmrc`) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The portfolio pages work without any configuration; only the chat needs the environment variables below.

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

There is also an `npm run lint` script, but ESLint is not set up yet, so it opens a setup prompt instead of linting.

### Environment variables

To use the chat, put these in a `.env` file at the repository root. Git ignores it.

| Variable | Used for |
|----------|----------|
| `GOOGLE_GENERATIVE_AI_API_KEY` | Gemini responses and embeddings |
| `PINECONE_API_KEY` | Pinecone access |
| `PINECONE_INDEX_NAME` | Pinecone index holding the resume embeddings (768 dimensions) |
| `KV_REST_API_URL` | Redis store for rate limiting |
| `KV_REST_API_TOKEN` | Redis store for rate limiting |
| `RESUME_URL` | Resume PDF to index (ingest script only) |

## How the chat works

1. `scripts/ingest.ts` downloads the resume PDF, splits it into chunks, embeds them, and stores them in Pinecone.
2. When a visitor asks a question, `app/api/chat/route.ts` embeds it and retrieves the three closest chunks.
3. Gemini streams back an answer, instructed to use only those chunks.

Requests are limited to 5 per minute per IP address.

To index the resume, or re-index it after an update:

```bash
npx tsx scripts/ingest.ts
```

Chunks are overwritten by position. If a new resume produces fewer chunks than the last one, clear the old records from Pinecone first so the chat doesn't use outdated text.

## Updating content

| Content | Where to edit |
|---------|---------------|
| Name, graduation date, links, About text | `app/data/intro.json` |
| Experience | `app/data/experience.json` |
| Skills | `app/data/skills.json` |
| Projects | `app/data/projects.json` |
| Awards | `app/data/awards.json` |
| Education | `app/data/education.json` |
| Volunteer work | `app/components/volunteer.tsx` |
| Hero text and photo | `app/page.tsx` |
| Contact message | `app/components/footer.tsx` |
| Page title and description | `app/layout.tsx` |
| Link preview image | `app/opengraph-image.tsx` |

In `projects.json`, the project marked `"featured": true` gets the large showcase card. In `experience.json`, roles marked `"featured": true` are shown in full and the rest collapse under "Earlier experience". The site's resume links point to the PDF in S3, so upload new versions there and then re-index the chat. The About me section of this README is maintained by hand.

## Project structure

```
app/
├── api/chat/route.ts   # Chat endpoint: rate limiting, retrieval, streaming
├── components/         # Page sections, navigation, and chat widget
├── data/               # Site content as JSON
├── fonts/              # Self-hosted font files
├── hooks/              # Scroll-reveal hook
├── types/              # Shared TypeScript types
├── globals.css         # Design tokens and custom styles
├── layout.tsx          # Root layout, fonts, metadata, analytics
├── opengraph-image.tsx # Link preview image
└── page.tsx            # Home page
scripts/
└── ingest.ts           # Indexes the resume in Pinecone
```

## Deployment

The site is set up to deploy on [Vercel](https://vercel.com/). Import the repository, add the environment variables above to the project, and deploy. `RESUME_URL` is only needed where you run the ingest script.
