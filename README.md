# Stewart Farms — Store Locator

A polished, self-contained website that helps customers find the nearest place
to buy **Stewart Farms** craft-cannabis wellness products (bath bombs, balms,
CBD/THC oral sprays) across Canada.

Stewart Farms is based in St. Stephen, New Brunswick. Products are sold at the
company's own farmgate dispensary and distributed through provincial cannabis
channels in **ON, AB, BC, NB, MB, NS and YT**.

## Features

- **Interactive map** (Leaflet + OpenStreetMap — no API key, no billing).
- **"Use my location"** — browser geolocation sorts stores nearest-first with a
  Haversine distance on every card.
- **Search by city or postal code** — an offline geocoder covers every market
  Stewart Farms ships to and falls back to the province centroid from a postal
  code's FSA, so no network round-trip is needed.
- **Filters** — by province, by product line, and a toggle for online stores.
- **Store cards** link out to turn-by-turn **Google Maps directions** and the
  retailer's website; online stores link straight to the provincial shop.
- **Three store tiers** — the flagship farmgate dispensary, official provincial
  online stores, and bricks-and-mortar retail partners, each with its own pin.
- **Responsive** and **graceful** — if the map library can't load, the list,
  search and filters all keep working.
- **Compliance-aware** — 19+ messaging and a "confirm stock before visiting"
  disclaimer, since cannabis inventory rotates between deliveries.

## Run it

It's a static site — no build step.

```bash
cd stewart-farms-locator
python3 -m http.server 8099   # then open http://localhost:8099
```

Or open `index.html` directly in a browser. (Leaflet, map tiles and Google
Fonts load from their CDNs, so an internet connection is needed for the live
map; the store list works regardless.)

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, hero, locator, products, footer |
| `styles.css` | Wellness design system (forest / cream / terracotta) |
| `app.js` | Map, geocoder, distance sort, filters, rendering |
| `data/stores.js` | Curated store dataset + product catalogue |

## Updating the store list

Edit `data/stores.js`. Each entry needs `id`, `name`, `retailer`, `type`
(`flagship` | `online` | `retail`), `province`, `lat`, `lng` and a `products`
array (values must come from `STEWART_FARMS_PRODUCTS`). Retail entries also take
`address`, `city`, `postal`, `phone` and `hours`.

> **Note on data:** retail listings are a representative wayfinding guide built
> from Stewart Farms' published distribution provinces; phone numbers are
> placeholders. Wire `data/stores.js` to an authoritative retailer feed before
> production use.
