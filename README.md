# Wedding Decor

Website and e-shop for Wedding Decor, a wedding and baptism decoration store in Livadeia. React, TypeScript and Vite; the site is in Greek and has no backend.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and bundle into dist/
npm run lint
```

## Editing the content

- **Products, categories, prices:** `src/products.ts`. Set `price` (in euro) on a product to show it; without one the site says "Τιμή κατόπιν επικοινωνίας".
- **Albums (Στολισμοί, Βαπτίσεις, Γενέθλια):** `src/albums.ts`.
- **Reception estimate:** every amount is in `src/pricing.ts`. They are placeholders until the store supplies its rates; then set `PRICES_CONFIRMED` to `true` to remove the notice on the page.
- **Address, phone, email, social links:** `src/shop.ts`.
- **Photos:** `npm run images -- "C:/path/to/Wedding Decor"` converts the originals (`Album 1`, `Album 2`, `Products`) to WebP in `public/images`.

## How orders work

The cart is kept in the visitor's browser. Sending an order opens the visitor's email app with a prepared message to the store; there is no online payment and the site stores no orders.

## Deployment

Serve `dist/` as static files, with unknown paths falling back to `index.html` so that `/eshop` and `/kalathi` open directly.
