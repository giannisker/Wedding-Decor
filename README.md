# Wedding Decor

Website and e-shop for Wedding Decor, a wedding and baptism decoration store in Livadeia. React, TypeScript and Vite; the site is in Greek and has no backend.

```bash
npm install
npm run dev      # http://localhost:5173/Wedding-Decor/
npm run build    # type-check and bundle into dist/
npm run lint
```

## Editing the content

- **Products, categories, prices:** `src/products.ts`. Set `price` (in euro) on a product to show it; without one the site says "Τιμή κατόπιν επικοινωνίας".
- **Albums (Στολισμοί, Βαπτίσεις, Γενέθλια):** `src/albums.ts`.
- **Reception estimate:** every amount is in `src/pricing.ts`. They are placeholders until the store supplies its rates; then set `PRICES_CONFIRMED` to `true` to remove the notice on the page.
- **Address, phone, email, social links:** `src/shop.ts`.
- **Product titles and photo order:** `assets/product-titles.txt`, one product per line.
- **Photos:** put the originals in `assets/` (`Album 1`, `Album 2`, `Products`, `Flowers`), add new product photos to `product-titles.txt`, then run `npm run images` to create the web versions in `public/images`. A new product also needs an entry in `src/products.ts`.

## How orders work

The cart is kept in the visitor's browser. Sending an order opens the visitor's email app with a prepared message to the store; there is no online payment and the site stores no orders.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which publishes the site to https://giannisker.github.io/Wedding-Decor/. In the repository's Settings > Pages, Source must be "GitHub Actions".

`base` in `vite.config.ts` must match the repository name. Set it to `/` for a custom domain.
