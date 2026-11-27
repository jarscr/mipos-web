# miPOS web

Sitio comercial de miPOS (www.mipos.co.cr): HTML estático hecho con [Astro](https://astro.build), publicado en
**Cloudflare Pages**. Sin base de datos ni servidor propio.

| Recurso | Dónde |
| --- | --- |
| Páginas, CSS y JavaScript del sitio, `sitemap`, `robots.txt` | Cloudflare Pages (este repositorio) |
| Imágenes, videos, PDF, instaladores | DigitalOcean Spaces, carpeta `v5-web/` → `https://cdn.mipos.co.cr/v5-web/` |

## Trabajar en local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ como en producción
```

- `src/pages/`: una página por archivo (`precios.astro` → `/precios`).
- `src/layouts/Base.astro`: la plantilla de todas las páginas (head, encabezado, pie, barra del teléfono).
- `src/components/`: encabezado y pie.
- `src/data/sitio.ts`: precios de planes y complementos, enlaces de WhatsApp y la dirección del CDN. Los precios se
  cambian **solo aquí**: páginas y datos para Google los leen de este archivo.
- `src/data/paginas.json`: título, descripción y preguntas frecuentes de cada página.
- `public/kit/`: el kit de diseño (no se edita a mano). `public/css/marca.css`: los colores y la tipografía de la
  marca. `public/css/sitio.css`: lo propio del sitio.
- `public/_headers`: la política de seguridad (CSP) y la caché que aplica Cloudflare.

## Imágenes y archivos al CDN

Los archivos pesados van en `cdn/` (no se publican con el sitio) y se suben a Spaces:

```bash
npm run cdn            # sube lo que cambió
npm run cdn -- --todo  # sube todo
```

Las credenciales salen de `~/.mipos-v5.env` (`SPACES_KEY`, `SPACES_SECRET`, `SPACES_BUCKET`, `SPACES_REGION`); nunca
van en el repositorio. En las páginas: `img('producto/caja-escritorio.webp')`. Una imagen que cambia lleva un nombre
nuevo (se guarda un año en caché).

## Publicar en Cloudflare Pages (una sola vez)

1. Cloudflare › Workers & Pages › Create › Pages › Connect to Git › `jarscr/mipos-web`.
2. Framework preset **Astro**; build command `npm run build`; output directory `dist`; variable `NODE_VERSION` = `22`.
3. Custom domains: `www.mipos.co.cr` y `mipos.co.cr`. Con el dominio en Cloudflare, los registros DNS los crea Pages.
   Redirigir `mipos.co.cr` → `www.mipos.co.cr` con una regla de redirección (o al revés, pero uno solo como canónico).
4. Cada push a `main` publica en producción; cada rama tiene su vista previa (`<rama>.mipos-web.pages.dev`).

`cdn.mipos.co.cr` sigue apuntando a Spaces; se recomienda dejarlo con el proxy de Cloudflare encendido para que la
mayoría de las descargas salgan de la caché de Cloudflare.

## Diseño

Skill `design-taste-frontend` (kind software) con el sistema de diseño de miPOS: mango `#FC7A00`, sol `#FCBA01`,
crema `#FFF8EE`, carbón `#141210`; Poppins + Inter; trato de usted. Texto sobre mango siempre en carbón. Las capturas
son de v5 con datos de ejemplo (nunca datos reales de clientes).
