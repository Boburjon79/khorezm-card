# Khorezm Card

Static Uzbek-language website for Khorezm Card product examples and order inquiries.

## Run locally

Serve this folder with a static HTTP server to enable the browser module used by the 3D card (for example, `python -m http.server`). No build step or package installation is required. Opening `index.html` directly may show the product-photo fallback instead of the 3D card.

The home page uses Three.js 0.180.0 as an ES module from jsDelivr to render the interactive card mockup. If WebGL or the external module is unavailable, the page keeps the local product photo as a fallback. Google Fonts are also loaded from Google Fonts.

## Pages

- `index.html`: card collection, interactive 3D sample, service information, price, and FAQ.
- `buyurtma.html`: inquiry form.
- `karta-haqida.html`: ordering steps and service overview.
- `afzalliklar.html`: actual product photographs and visual samples.
- `savollar.html`: FAQ and WhatsApp help form.

## Ordering and privacy

There is no backend. The order form validates the entries in the browser and opens a prefilled WhatsApp message to `+998 99 608 4025`. The customer reviews and sends the message. Chosen image files stay in the browser; customers must attach them to the WhatsApp conversation themselves. The site does not ask for bank card numbers, PINs, CVVs, or passwords.

The verified contact links currently used in the pages are Telegram `@khorezmcards` and Instagram `@khorezm_cards`.

## Deployment

The repository is a static GitHub Pages site published from the repository root. Keep page links and asset paths relative so they continue to work at the `/khorezm-card/` project URL.
