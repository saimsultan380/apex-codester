# Apex Codester

Award-style marketing site for Apex Codester. The home page includes the hero and the sections below it.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

## Content

Copy lives in `content/site.ts` and `content/home.ts`. Anything in square brackets is a placeholder. See `CONTENT_TODO.md`.

## Enquiry email

The home form posts to `/api/contact`. It stays unsent until these are set:

```bash
RESEND_API_KEY=
RESEND_FROM=
CONTACT_TO=
CONTACT_WEBHOOK_URL=
```

`CONTACT_WEBHOOK_URL` is optional. Without the Resend values the form returns a clear error and does not pretend the message was delivered.
