# archiva.hn — Diseño de la interfaz (OCR multipágina)

Prototipo navegable en español (Honduras). Abra `index.html` en el navegador; no requiere servidor.
Las fuentes se cargan desde Google Fonts (requiere internet).

## Páginas
| Archivo | Contenido |
|---|---|
| `index.html` | Landing: hero en una pantalla con video, flujo por página, búsqueda, datos clave, estados, límites, reintento parcial, stack |
| `panel.html` | Cola de OCR en vivo ("Procesando página N de 50"), KPIs, origen del texto, documentos recientes |
| `cargar.html` | Carga simulada: S3 → SHA-256 → duplicados → conteo → clasificación por página → cola. Botón para simular duplicado |
| `documento.html` | Visor del PDF, mapa de 50 páginas, texto por página, intentos y "Reintentar solo las fallidas". Acepta `?p=38` |
| `buscar.html` | Búsqueda funcional sobre datos de ejemplo, con normalización de RTN, identidad, montos y referencias |
| `tecnologia.html` | Arquitectura, modelo de datos (Drizzle), estados, límites, proveedores de OCR, pruebas Vitest, stack |

## Recursos
- `assets/css/styles.css`: sistema de diseño (texturas de papel, lino y cuero, iconos circulares, formas de tarjeta)
- `assets/js/layout.js`: encabezado, pie, sprite de iconos, logo animado, efectos de aparición e inclinación 3D
- `assets/img/`: fotos de Pexels (licencia libre), redimensionadas a 2000 px
- `assets/video/hero-archivo.mp4`: video del hero generado con ffmpeg a partir de esas fotos (16 s, 1080p)
- `assets/og/og-archiva.png`: imagen Open Graph 1200×630 (fuente: `og-template.html`)
- `assets/favicon/`: SVG, ICO, PNG 32/192/512 y apple-touch-icon

Los números, nombres de archivo y resultados de pruebas son datos de ejemplo para la demostración.
