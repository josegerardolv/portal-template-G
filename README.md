# portal-template-G — Plantilla base para portales web

Plantilla base en Angular para iniciar nuevos portales y sistemas web, reutilizable como punto de partida.

## Stack

`Angular 20` `TypeScript` `Tailwind CSS` `Angular Material` `REST API` `Docker`

- Frontend en Angular / TypeScript, con Tailwind CSS y Angular Material.
- Lectura de QR con `@zxing/ngx-scanner` y generación con `qrcode`.

## Cómo correrlo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm start

# Build de producción
npm run build:prod
```

También hay `npm test` y `npm run lint`.

## Estructura

```
src/               # Código fuente Angular
angular.json       # Configuración del proyecto
tailwind.config.js
index.html
```

## Autor

José Gerardo Luis Valencia — [github.com/josegerardolv](https://github.com/josegerardolv)
