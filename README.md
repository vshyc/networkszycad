# Darek Szyca's CV

The source of [home.szycad.com.pl](https://home.szycad.com.pl/): a one-page CV built with
[Astro](https://astro.build), served by nginx from a Kubernetes pod on a Raspberry Pi.

## Change the content

All text lives in `src/data/cv.yaml`. The page, the PDF and the search metadata are built from it.

1. Edit `src/data/cv.yaml`.
2. Run `npm run pdf` to refresh `public/darek-szyca-cv.pdf`.
3. Run `npm test`.

The learning path at `/learning-path/` comes from `src/data/learning-path.yaml`.

To show a portrait next to the headline, save it as `src/assets/portrait.jpg`
(`.png` and `.webp` also work).

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npx playwright install chromium   # once, for the tests and the PDF
npm run dev                       # http://localhost:4321
npm test
```

## Run the container

```sh
docker compose up --build         # http://localhost:8000
```

The container listens on port 8000 and answers health checks on `/health`.
