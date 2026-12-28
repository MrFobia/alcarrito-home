# AlCarrito · Home (prototipo)

Home de AlCarrito en Vite + React + Tailwind v4, basado en la propuesta 1 de Figma (AlCarrito-CAOS, nodo 3136-2111).

## Cómo correrlo

```
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

`npm run build` genera la versión lista en `dist/`.

## Estructura

- `src/index.css`: tokens CAOS (colores, tipografía Roboto) en `@theme`.
- `src/data/catalog.ts`: productos, universos y tiendas de ejemplo.
- `src/cart.tsx`: estado del carrito y favoritos.
- `src/data/home.ts`: contenido editable del home (subcategorías, sugeridos y banner de temporada).
- `src/components/`: Header, Hero, Universos (categorías), Sugeridos, BannerTemporada, Subcategorias, Escena, Tiendas, Footer, CartDrawer, QuickView, ProductCard. `ficha/` tiene el detalle del producto.
