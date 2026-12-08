# O3 Steez

The storefront for **O3 Steez**: Always Stay Steezy. Customers order by Instagram DM ([@03.steez](https://instagram.com/03.steez)).

Built with Next.js (App Router) and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

## Editing

- **Products** are in `lib/products.ts`: names, descriptions, colours, sizes, photos and categories.
- **Brand links** (Instagram handle, DM link and tagline) are in `lib/site.ts`.
- **Photos and the film** are in `public/media/`.

## Ordering flow

Customers add pieces to the bag, which is saved in their browser. They tap **Order on Instagram**: the order text is copied to their clipboard and a DM to @03.steez opens.
