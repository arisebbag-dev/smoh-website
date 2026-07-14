# State of Mind Health — Website Rebuild

A custom Next.js 14 website for State of Mind Health, built with TypeScript and Tailwind CSS.

The redesign replaces the original text-heavy beige template with a richer visual system: a cinematic homepage, custom brand mark, layered editorial layouts, locally bundled practice imagery, responsive service cards, a patient journey, a complete-picture care visualization, premium global navigation, and a substantial footer.

## Run locally

```bash
npm ci --no-audit --no-fund
npm run dev
```

Open `http://localhost:3000`.

## Verify the production build

```bash
npm run build
npm run start
```

The supplied `package-lock.json` is synchronized with `package.json` and uses the public npm registry. The included `.npmrc` disables spinner, audit, and funding output so installation remains clear and reliable.

## Deploy to Vercel

1. Push this folder to a GitHub repository and import it into Vercel.
2. Add the environment variable `CONSULTATION_WEBHOOK_URL` for the secure destination that receives consultation requests.
3. Point `www.stateofmindhealth.com` to the Vercel project.

Until `CONSULTATION_WEBHOOK_URL` is configured, the consultation form fails safely and directs visitors to call the office rather than losing a submission.

## Main content files

| File | Contains |
|---|---|
| `lib/site.ts` | Phone, address, telehealth, provider facts, CTA labels |
| `lib/services.ts` | Service pages |
| `lib/conditions.ts` | Condition pages |
| `lib/faqs.ts` | Frequently asked questions |
| `lib/articles.ts` | Patient-resource articles |
| `lib/legal.ts` | Policy pages |

Page-specific content lives in `app/**/page.tsx`.

## Before launch

1. Have healthcare counsel review the final legal and privacy pages.
2. Configure and test `CONSULTATION_WEBHOOK_URL` end to end.
3. Replace the current provider portrait with a newly commissioned high-resolution headshot when available.
4. Confirm all current practice facts, fees, policies, and scope statements before publishing.
5. Add analytics only after a privacy and healthcare-compliance review.

## Verification completed

- Clean `npm ci --no-audit --no-fund` installation using the public npm registry
- Successful optimized Next.js production build
- 52 generated routes in the production build
- Homepage, about, provider, contact, services, conditions, consultation, and privacy routes returned HTTP 200
- Consultation API rejects incomplete submissions with HTTP 422
- No visible placeholder or internal drafting text on tested public routes
- No third-party JavaScript analytics or tracking packages installed
