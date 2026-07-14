# Delivery Notes

## What was rebuilt

- Entire homepage visual direction and content hierarchy
- Custom State of Mind Health brand symbol and wordmark treatment
- Responsive desktop and mobile navigation
- Cinematic hero and trust strip
- Provider spotlight with real portrait photography
- Premium services grid with custom inline icons
- “Complete picture” care visualization
- Five-step new-patient journey
- Conditions presentation
- Privacy, insurance, and superbill section
- Suffern office and New York telehealth section
- FAQ presentation and final call to action
- Global page headers, next-step panels, accordion styling, and footer
- About, provider, and contact pages with real imagery and no placeholders

## Technical fixes

- Repaired and synchronized `package-lock.json` with public `registry.npmjs.org` package URLs
- Added `.npmrc` to force the public npm registry and disable progress/audit/funding noise
- Confirmed `npm ci --no-audit --no-fund` works
- Confirmed optimized Next.js production build succeeds
- Kept the existing route structure, structured data, metadata, consultation endpoint, and accessibility foundations
- Added no heavy UI framework or unnecessary runtime dependency

## Photography

The current package includes locally bundled office, horizon, and provider imagery. The provider image is suitable for launch review but should eventually be replaced with a newly commissioned high-resolution portrait for the strongest final result.

## Required deployment configuration

Set `CONSULTATION_WEBHOOK_URL` in the deployment environment. Without it, the form intentionally returns a clear message directing visitors to call the office.
