# Bitácora de apoyo con IA · Senderos 2.0

## Objetivo
Construir una aplicación Angular 22 para el Club de Montaña Cumbre, siguiendo el árbol de rutas y los retos de creación de los once niveles de la guía.

## Uso de IA
Se utilizó IA como apoyo para proponer estructura de archivos, modelos TypeScript, componentes standalone, servicios reactivos, guards, resolver, formularios y pruebas. El código debe revisarse y ejecutarse en el entorno local antes de considerarlo evidencia de compilación.

## Decisiones técnicas
- Se conserva la organización por `modelos`, `datos`, `componentes`, `servicios`, `paginas`, `guards` y `resolvers`.
- Se utiliza estado reactivo con signals.
- Las lecturas HTTP de refugios y opiniones usan `httpResource` y archivos JSON locales.
- Las pestañas de opiniones y fotos, el formulario Planear y el módulo de administración se cargan de forma diferida.
- El mapa 3D se protege con `canMatch` y permanece desactivado por defecto.
- El servidor de publicación debe responder `index.html` para rutas SPA.

## Alcance implementado
Pie de club; modelos `Sendero`, `Opinion` y `Refugio`; tarjetas; Favoritos, Recientes y Mochila; guía de seguridad; filtros y orden en URL; detalle con resolver; pestañas diferidas; sesión y panel privado; función beta; HTTP; Planear y Contacto; página 404; pruebas de componentes, servicios, guards y resolver.

## Validación pendiente en el equipo
Registrar aquí la salida real de `node --version`, `npm install`, `npm test` y `npm run build`, junto con capturas del navegador, tamaño de los chunks y URL de despliegue. No se inventan resultados de ejecución.

## Notas de versión 2.0
Senderos 2.0 permite explorar senderos, guardar favoritos, revisar refugios y consejos de seguridad, consultar opiniones, preparar salidas y contactar al club. Incluye rutas protegidas, rutas hijas y carga diferida. La validación final se completa al ejecutar las pruebas y la compilación en un entorno compatible con Angular 22.
