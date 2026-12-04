# Senderos 2.0 · Angular 22

Aplicación del Club de Montaña Cumbre construida siguiendo el árbol de trabajo de la guía **Rutas en Angular 22** y sus retos “Hazlo tú” de los niveles 1 a 11.

## Requisitos del entorno

Angular 22 requiere Node.js `^22.22.3`, `^24.15.0` o `^26.0.0`; usa Angular CLI 22 y TypeScript `>=6.0.0 <6.1.0`. El archivo `.nvmrc` fija Node.js `22.22.3`.

```bash
node --version
npm --version
# Ejecuta estos comandos desde la carpeta senderos
npm install
npm start
```

Abre `http://localhost:4200`.

## Dependencias principales

Las versiones de Angular (`core`, `common`, `compiler`, `forms`, `router`, `platform-browser`, `build`, `cli` y `compiler-cli`) están alineadas en `22.2.5`. También se incluyen TypeScript 6.0, RxJS 7, Zone.js, Vitest y jsdom en `package.json`.

## Pruebas y compilación

```bash
npm test
npm run build
```

El resultado de producción se genera en `dist/senderos/browser/`. Para publicar en un servidor estático, configura el fallback de rutas SPA para que las URL no reconocidas por el servidor respondan `index.html`.

Ejemplo de Nginx:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Rutas principales

- `/` portada
- `/senderos?dificultad=alta&orden=distancia` catálogo filtrable y ordenable
- `/senderos/:id` detalle con resolver y pestañas hijas
- `/senderos/:id/opiniones` y `/senderos/:id/fotos` vistas diferidas
- `/senderos/:id/planear` Signal Forms y `canDeactivate`
- `/favoritos` lista guardada
- `/guia` guía de seguridad; `/ayuda` redirige a ella
- `/contacto` formulario de contacto
- `/login` acceso de demostración; `/admin` protegido
- `/mapa-3d` ruta experimental con `canMatch` (desactivada por defecto)
- `/**` página 404 de la aplicación

## Datos

Los senderos y refugios iniciales son datos ficticios del taller. Los archivos `public/datos/*.json` simulan el servidor HTTP para opiniones y refugios. No se requiere backend.

## Notas de implementación

- Componentes standalone y `OnPush`.
- Estado compartido con signals, `computed()` y `asReadonly()`.
- `input()`, `input.required()`, `output()` e `inject()`.
- `httpResource` para lectura HTTP.
- Signal Forms para Planear y Contacto.
- Guards funcionales, resolver, rutas hijas y carga diferida.
- Pruebas unitarias con Vitest.

La sesión 7 del nivel 8 permite activar la beta en `Config.activarBeta()`. En esta versión permanece desactivada de inicio para que `/mapa-3d` se comporte como ruta no disponible hasta habilitarla desde código.
