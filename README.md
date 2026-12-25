# Wedding Decor

The website of **Wedding Decor**, a wedding and baptism decoration boutique in Livadeia, Greece.

### [Visit the site](https://giannisker.github.io/Wedding-Decor/)

![A church entrance decorated with a flower arch, white roses and gold lanterns](public/images/wedding-01-6.webp)

## What you can do on the site

- **Browse past events** in the wedding and baptism photo albums.
- **Shop** for children's formal wear, baptism sets, bouquets, candles, small suitcases and biscuits.
- **Estimate the cost of a reception** from the place, number of guests, flowers and extras.
- **Find the store** on the map, or contact it by phone, email, Instagram or Facebook.

The site is in Greek and works on phones and computers.

**How ordering works:** customers add products to the cart and fill in a delivery address in Greece. Online payment is not connected yet, so the payment button does nothing for now.

## Updating the site

| To change | Edit |
|---|---|
| Product titles, the order of their photos, and photographer credits | `assets/titles-and-credits.txt` |
| Prices, descriptions and categories | `src/products.ts` |
| Photo albums | `src/albums.ts` |
| Amounts used by the cost estimate | `src/pricing.ts` |
| Address, phone, email and social links | `src/shop.ts` |

The amounts in `src/pricing.ts` are placeholders. Once the store confirms them, set `PRICES_CONFIRMED` to `true` to remove the notice on the page.

**To add a product:**

1. Put its photos in a folder inside `assets/Products`.
2. Add a line with the photo names and title to the `[Products]` part of `assets/titles-and-credits.txt`.
3. Add the product to `src/products.ts`.
4. Run `npm run images` to prepare the photos for the web.

**To add an album:**

1. Put its photos in a new folder inside `assets/Albums`, such as `Wedding 02`.
2. Add the photographer to the `[Photographers]` part of `assets/titles-and-credits.txt`.
3. Run `npm run images`. The photos are numbered in file name order: `wedding-02-1`, `wedding-02-2` and so on.
4. Add the album to `src/albums.ts`.

## Running it on your computer

You need [Node.js](https://nodejs.org) 24 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/Wedding-Decor/.

## Publishing

Every push to `main` publishes the site automatically through GitHub Actions. In the repository's Settings > Pages, Source must be set to **GitHub Actions**.

If the repository is renamed or gets its own domain, update `base` in `vite.config.ts`.

Address suggestions come from [Photon](https://photon.komoot.io), a free service based on OpenStreetMap that is meant for light use. If it is unavailable, customers can still type their address.

Built with React, TypeScript and Vite.
