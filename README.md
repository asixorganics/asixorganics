# ASIX Organics — React + Vite

This storefront is intended exclusively for customers ordering for delivery within India. All prices are in INR. International shipping is not offered.

## Run locally
Install Node.js 22.12+ (or another version supported by Vite 7). Open this folder in VS Code, then run:

```sh
npm install
npm run dev
```
Open the localhost URL printed in the terminal.

## Production build
`npm run build` generates `dist/`. `npm run preview` serves that build locally. For Vercel use the Vite preset, build command `npm run build`, output folder `dist`.

## Edit the project
- `src/App.jsx`: composition, cart state, checkout
- `src/App.css`: storefront styles
- `src/index.css`: global styles
- `src/components/`: individual React components
- `src/data/products.js`: varieties, prices, descriptions
- `src/assets/mango.svg`: illustrative placeholder artwork

## Before launch
Verify pricing, stock, company and email details. Replace the illustration with actual product photos. To enable WhatsApp order requests, copy `.env.example` to `.env.local` and set `VITE_WHATSAPP_NUMBER` to the verified business number. Restart Vite. The variable is public, not a secret. Without it the site only previews order requests. Pincode checking validates format only, not serviceability. There is no payment processing, order database, or authentication; connect a secure backend, logistics API, payment gateway and required legal policies before accepting live orders.
