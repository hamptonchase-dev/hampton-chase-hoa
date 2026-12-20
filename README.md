# Hampton Chase HOA Website

Static community site for Hampton Chase HOA (Marietta, GA, Cobb County). Built with **Astro** (static output), **Tailwind CSS**, and **Pagefind** (free client-side search). Hosting cost is $0 on Cloudflare Pages.

Pages: Home, Documents, Announcements, Calendar, New Residents, Trash & Recycling, Local Resources, Photo Gallery, Board & Contact.

## Local development

Requires Node 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321 (search is not available in dev)
npm run build    # builds ./dist and generates the Pagefind search index in dist/pagefind
npm run preview  # serve the built site (including search) locally
npm run check    # TypeScript/Astro type check
```

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20+ (set the `NODE_VERSION` environment variable to `20` or higher) |
| Production branch | `main` |

Every push to `main` redeploys automatically. After the custom domain is live, add `site: "https://hamptonchasehoa.net"` to `astro.config.mjs`.

**Expiring announcements:** active vs. archived status is calculated at build time (using America/New_York dates). Rebuild after an expiration date passes by pushing any change, clicking *Retry deployment* in Cloudflare, or adding a Cloudflare Pages *Deploy Hook* triggered daily by a free scheduler.

## Updating content

All content lives in `src/content/`. Dates are `YYYY-MM-DD`. Items marked `placeholder`/`sample` should be replaced with real content, then remove that flag (or set it to false).

### Announcements: `src/content/announcements/*.md`

Add one Markdown file per notice:

```md
---
title: "Pool Opens Memorial Day Weekend"
date: "2027-05-01"
expires: "2027-05-31"   # optional; omit to never expire
category: "Events"      # Parking | Trash & Services | Meetings | Inspections | Events | General
pinned: false
---
Notice text in Markdown.
```

The homepage shows the 5 newest active notices (pinned first). Expired notices appear in the Archive section of `/announcements`. Delete `sample: true` lines from real notices.

### Documents: `src/content/documents/*.json`

1. Put the PDF in `public/docs/governing/`, `public/docs/guidelines/`, or `public/docs/minutes/`.
2. Add or edit a JSON entry:

```json
{
  "title": "Bylaws",
  "category": "Bylaws",
  "description": "Association bylaws.",
  "url": "/docs/governing/bylaws.pdf",
  "access": "public",
  "order": 1
}
```

Categories: `CC&Rs & Declaration`, `Bylaws`, `Rules & Architectural Guidelines`, `ARC Forms`, `Meeting Minutes`, `Financials`. Entries with `"access": "restricted"` (use for Financials) show a **Request Access** button that emails hamptonchase@gmail.com. A `url` can also point to a Google Drive/Dropbox share link. The current `.txt` files in `public/docs/` are placeholders to replace.

### Calendar: `src/content/events/*.json`

One JSON file per meeting or deadline (`title`, `date`, `time`, `type`, `location`, `note`). Past dates drop off automatically at the next build. To embed a public Google Calendar, set `GOOGLE_CALENDAR_EMBED_URL` at the top of `src/pages/calendar.astro`.

### Contractors: `src/content/contractors/*.json`

`name`, `trade`, `note`, optional `contact`. Review resident submissions quarterly. The page already includes the "resident-submitted recommendations, not HOA endorsements" disclaimer.

### Gallery: `src/content/gallery/*.json`

1. Add the approved photo to `public/images/gallery/` (resize to about 1600px wide, JPG or WebP).
2. Add a JSON entry with `title`, `image` (e.g. `/images/gallery/fall-2027.jpg`), `alt` (describe the photo), optional `caption`, `credit`, `date`.

Residents submit photos by email (hamptonchase@gmail.com, subject "Community Photo Submission"); the board approves before posting.

### Board roster and management company

Edit the placeholders in `src/pages/board.astro` (names, term end dates, management company name, portal URL, phone). Do not list personal emails or phone numbers.

## Structure

```text
src/content/{announcements,documents,events,contractors,gallery}/
src/pages/        one file per page
src/layouts/      shared layout, nav, footer
src/lib/site.ts   contact email, nav, official links
public/docs/      document files; public/images/gallery/  photos
```

## Notes

- Contact address used site-wide: hamptonchase@gmail.com (with pre-filled mailto subjects).
- Do not commit tokens, passwords, or resident personal data.
