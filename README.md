# SuperZip static marketing website

A lightweight, responsive React + Vite single-page marketing site. It is static at build time; no backend or database is included.

## Run locally
1. Install Node.js (LTS).
2. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL printed by Vite.

## Build for static hosting
```bash
npm run build
```
Upload the contents of `dist/` to your hosting provider.

## Before publishing — important edits
1. In `src/main.jsx`, replace `hello@YOURDOMAIN.com` with your real business email.
2. Confirm the ₹999/year individual price and define the exact licence scope (one user? number of devices?).
3. Define group pricing and enterprise terms before accepting payment.
4. Implement the 15-day trial activation process. Current CTAs open an email request; they do not activate a trial automatically.
5. Confirm supported archive formats, OS versions, file-size limits and system requirements.
6. Add actual download links when Windows/macOS installers are ready.
7. Add Privacy Policy, Terms, Refund/Cancellation policy and business contact details.
8. Remove or update any claim that does not match the released product.

## Benchmark honesty
The comparison table deliberately marks SuperZip size/speed results as "Benchmark pending". Do not publish speed or compression-ratio superiority claims until SuperZip, 7-Zip and WinRAR have been tested on identical datasets, hardware and settings. Competitor licence/pricing details can change; verify them for your target market before launch.

## Current product scope reflected here
- Windows and macOS
- Command-line compression and extraction
- No cloud processing or web app claims
- 15-day trial is presented as a proposed offer; activation is by email enquiry until implemented
