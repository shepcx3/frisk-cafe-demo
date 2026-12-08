# Frisk Café: website demo concept

A one-page website concept for **Frisk Café**, 72 Stone St S, Gananoque, Ontario.

> **This is an unsolicited demo, not the official Frisk Café website.** It was made to show the owner what a site could look like. It is hidden from search engines (`noindex, nofollow` meta tag plus `robots.txt`), and the catering form sends no data.

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | The whole page: header, hero, lunch deal, menu, cookie spotlight, cruise section, catering form, Meet Katy, The Hungry Herbivore, reviews, visit, footer |
| `styles.css` | All styling (mobile first, no framework) |
| `script.js` | Mobile nav, menu tabs, today's hours highlight and open/closed status (Gananoque time), demo form, scroll reveals |
| `images/` | Placeholder photos from Unsplash |
| `favicon.svg` | Coffee cup with a leaf |
| `robots.txt` | Disallows all crawlers |

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Before going live: checklist

Search the code for `TODO` to find every item. The main ones:

- **Hours**: confirm Mon–Fri 9 am–4 pm (Yelp still shows 11–4). Update the table in `index.html`, the footer, the hero line, the JSON-LD block, and the `HOURS` object in `script.js`.
- **Phone**: replace the placeholder `(613) 555-0123` / `tel:+16135550123` (header Call button, Visit section and mobile bar).
- **Email**: replace `hello@example.com` in the Visit section.
- **Lunch deal**: confirm soup + half sandwich for $15.
- **Menu**: add prices, smoothie bowl flavours, the roaster's name, and confirm the plant-forward / vegetarian badges.
- **Reviews**: paste verbatim Google review excerpts (the cookie and service cards are placeholders).
- **Katy's bio**: confirm wording and add her photo.
- **The truck**: decide how "Where's the truck today?" gets updated.
- **Footer credit**: fill in the designer name and email.
- **Go-live**: remove the `noindex` meta tag, replace `robots.txt` with `User-agent: *` / `Allow: /`, remove the demo credit line, and update the `og:url`, `og:image` and JSON-LD `url` to the real domain.

## Swapping in real photos

Every image has a `<!-- Replace with Frisk's own photo -->` comment above it.

1. Put the new photo in `images/` (JPG or WebP, about 1200 px wide for the hero and 800 px for the others, under 250 KB).
2. Either keep the same file name, or update the `src` in `index.html`.
3. Update the `width`/`height` attributes to the new image's size (prevents layout shift) and rewrite the `alt` text to describe the real photo.

## Connecting the catering form

The form currently stops at the browser and shows a thank-you message. To make it send email, for example with [Formspree](https://formspree.io):

1. Create a form and copy its endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
2. In `index.html`, add `action="https://formspree.io/f/abcdwxyz" method="POST"` to `<form id="catering-form">`.
3. In `script.js`, inside the submit handler, replace the demo block with a `fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })` call, then show the success message when it resolves.

Netlify Forms, Basin or Google Forms work the same way.

## Photo credits

Placeholder photos are from [Unsplash](https://unsplash.com) under the Unsplash License. Replace them with Frisk's own photos before launch.
