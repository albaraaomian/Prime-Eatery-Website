# Prime Eatery

Website for Prime Eatery Burgers & Sandwiches in Dearborn, MI. The site shows the menu, photos, hours, and location, and links out for online ordering when the ordering URL is set.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Deploy to Cloudflare Workers

Log in once:

```sh
npx wrangler login
```

Then build and deploy the prebuilt output:

```sh
npm run build
npx nitro deploy --prebuilt
```
