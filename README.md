# Sean McGarry — personal website

A writing-first personal website built with Astro. It is statically generated, uses Markdown content collections, and is ready to deploy with Cloudflare Workers static assets.

## Before launch

Two items are intentionally left for Sean to confirm:

1. Replace the fallback `https://example.com` site URL by setting `SITE_URL` in local and Cloudflare build environments.
2. Complete the clearly marked biography placeholder on the About page.

## Local development

Use Node.js 22.23.4 or later.

```sh
npm install
npm run dev
```

Astro will print the local development URL. To verify the production site:

```sh
SITE_URL=https://your-domain.example npm run build
npm run preview
```

The generated site is written to `dist/`.

## Publish an article

Create a Markdown file in `src/content/writing/`. The filename becomes the article URL.

```md
---
title: "Article title"
description: "One or two sentences used in lists and social previews."
published: 2027-01-15
tags:
  - research software
  - AI
draft: false
---

Write the article here.
```

Then commit the file and push it to GitHub. Cloudflare will rebuild the static site. Set `draft: true` to keep an article out of the site and RSS feed.

Images placed in `public/images/` are available at `/images/filename.ext`. Fenced code blocks receive syntax highlighting. Inline mathematics uses `$...$`; display mathematics uses `$$...$$`.

## Content fields

| Field | Required | Purpose |
| --- | --- | --- |
| `title` | Yes | Article title |
| `description` | Yes | Archive, RSS and social summary |
| `published` | Yes | Publication date |
| `updated` | No | Last substantial revision date |
| `tags` | No | Descriptive article tags |
| `draft` | No | Excludes the article when `true` |
| `sample` | No | Displays a sample-content notice |
| `image` | No | Per-article social image path |

Estimated reading time is calculated automatically from the Markdown body.

## Cloudflare deployment

Connect the GitHub repository to a Cloudflare Worker and use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Environment variable: `SITE_URL=https://your-production-domain.example`
- Node.js version: `22.23.4`

`wrangler.jsonc` tells Cloudflare to publish `dist/` as static assets and use the generated `404.html` page for missing routes. No server adapter is needed. RSS is available at `/rss.xml`; the sitemap integration generates `/sitemap-index.xml` during the build.

## Project structure

```text
public/                 Static images and favicon
src/components/        Reusable interface components
src/content/writing/   Markdown articles
src/layouts/           Shared page and article layouts
src/pages/             Static routes and RSS endpoint
src/styles/            Design tokens and global styles
src/utils/             Article formatting helpers
```
