# James Bakhit — personal website

Built with SvelteKit. Five pages: Home, About, Writing, Contact, plus a BrokerCheck link in the menu.

## See it on your computer

```
npm install      (first time only)
npm run dev
```

Then open http://localhost:5173

## Change the words

All the text lives in one file: `src/lib/content.ts`.

- Wrap words in `*stars*` to make them italic.
- Lines marked `DRAFT` were written for the site, not taken from the resume. James should approve them.
- `pages` holds each page's browser-tab title and search description.
- `profiles` holds the links search engines connect to James. Fill in `entoroBio` and `crunchbase` when those pages exist. Empty ones are skipped.
- `site.url` is the web address. Update it if the domain isn't jamesbakhit.com.
- The photo is `src/lib/assets/portrait.jpg`.

## Hosting (recommended: Netlify, free plan)

1. Create a Netlify site and upload the `build` folder (or connect the code).
2. **Contact form:** Netlify picks the form up by itself. In Netlify → Forms → Form notifications, add an email notification to **jbakhit@entoro.com**.
3. **Preview link:** Netlify gives every upload its own link, which you can send to James before launch.
4. **Domain:** in Netlify → Domain management, add the domain, then change its DNS at the registrar (GoDaddy for jamesbakhit.com) to point to Netlify.

## Before going live

James is FINRA-registered, so Entoro's compliance team normally has to approve a personal website first. Every page already carries "Securities offered through Entoro Securities, LLC, member FINRA/SIPC." and a BrokerCheck link.

## Build for hosting

```
npm run build
```

This makes plain website files in the `build` folder.
