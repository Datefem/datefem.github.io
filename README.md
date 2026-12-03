# datefem.github.io

Sitio personal de **Datefem**, por ahora una experiencia inmersiva de **“En construcción”** hecha con [Astro](https://astro.build).

Universo oscuro con auroras, campo de estrellas animado en canvas, constelaciones, destellos, visual orbital y microinteracciones que responden al cursor. Todo sin librerías de animación externas.

## Requisitos

- Node.js 22 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

Abre <http://localhost:4321>.

## Build de producción

```bash
npm run build
npm run preview
```

El sitio estático se genera en `dist/`.

## Personalización

- `src/config.ts`: título, descripción, email de contacto, GitHub, fase y porcentaje de progreso.
- `src/pages/index.astro`: textos y estructura de la página.
- `src/styles/global.css`: colores, tipografía, animaciones y responsive.
- `src/components/Starfield.astro`: partículas, parallax y constelaciones del canvas.
- `public/favicon.svg`: ícono del sitio.

## Estructura

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Starfield.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   ├── styles/
│   │   └── global.css
│   └── config.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Accesibilidad y rendimiento

- Respeta `prefers-reduced-motion`: las animaciones se detienen y el canvas dibuja una versión estática.
- Contraste alto y jerarquía legible sobre los efectos de fondo.
- Canvas con `devicePixelRatio` limitado a 2 y cantidad de partículas ajustada al tamaño de pantalla.
- Sin fuentes ni scripts de terceros.

## Despliegue

El repositorio incluye `.github/workflows/deploy.yml` para publicar en GitHub Pages con GitHub Actions.

1. En GitHub, entra en **Settings → Pages** y selecciona **GitHub Actions** como origen.
2. Haz push a `main`; el workflow compila y publica el sitio.
3. El sitio quedará disponible en <https://datefem.github.io>.
