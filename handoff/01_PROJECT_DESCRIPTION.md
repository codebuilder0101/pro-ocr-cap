# archiva.hn — Descripción original del proyecto (Workana)

Texto original publicado por el cliente (C. / Grupo CAP, Honduras).
Referencia del sistema actual: https://capdmsrob-3kp7rnen.manus.space/

---

Description:
Debes enviar muestras de tus trabajos anteriores

Buscamos un desarrollador full stack con experiencia en React, Node.js, Typescript, procesamiento de pdf y ocr para crear  una plataforma de gestión documental llamada archiva.hn.

Se necesita que  el sistema permite subir un PDF de varias páginas como un solo documento. Necesitamos que, cuando se cargue un archivo de hasta aproximadamente 50 páginas, el pdf continúe almacenándose como un único documento, pero que el sistema procese el contenido completo mediante ocr y permita encontrar información ubicada en cualquiera de sus páginas.

Por ejemplo, si una factura, nombre, número de identidad, RTN, monto o referencia aparece en la página 38, ese contenido debe quedar indexado y poder encontrarse posteriormente mediante la búsqueda del sistema.

Alcance requerido

1. Detectar cuántas páginas tiene el PDF cargado.
2. Determinar cuáles páginas ya contienen texto digital y cuáles necesitan OCR.
3. Extraer el texto de todas las páginas, conservando el número y el orden de cada página.
4. Mantener el PDF como un solo documento; no debe dividirse en archivos separados.
5. Guardar el texto completo en el campo OCR del documento o en una estructura relacionada por páginas.
6. Permitir búsquedas por cualquier palabra o dato encontrado en las páginas procesadas.
7. Mostrar progreso del procesamiento, por ejemplo: "Procesando página 18 de 50".
8. Procesar el OCR en segundo plano para evitar que la pantalla quede bloqueada.
9. Implementar estados claros: pendiente, procesando, completado, completado con advertencias y error.
10. Permitir reintentar únicamente las páginas que hayan fallado.
11. Evitar procesar nuevamente documentos duplicados mediante el hash SHA-256 existente.
12. Utilizar la capa de texto original cuando el pdf ya sea digital, evitando ocr innecesario y reduciendo costos.
13. Establecer controles de tamaño, cantidad de páginas, tiempo de ejecución y consumo de memoria.
14. Incorporar pruebas automatizadas y documentación técnica breve.

Tecnología solicitada

Frontend: React 19, TypeScript y Tailwind CSS 4.
Backend: Node.js, Express y tRPC.
Base de datos: MySQL/TiDB con Drizzle ORM.
Almacenamiento: S3.
Procesamiento Pdf: pdf-lib.
Ocr e ia: integración existente con modelo gemini mediante un servicio interno.
Pruebas: Vitest.

El sistema debe permitir  carga de documentos, almacenamiento en S3, cola de trabajos OCR, búsqueda documental, detección de duplicados y campos como ocrText y ocrStatus. El trabajo consiste principalmente en crear  el procesamiento multipágina, no en construir el sistema desde cero.

Criterios de aceptación

El desarrollo se considerará terminado cuando:

- Un PDF de 50 páginas se guarde como un solo documento.
- El OCR o la extracción de texto cubra las 50 páginas.
- Se pueda buscar una expresión ubicada en cualquier página y obtener el documento correcto.
- Se pueda identificar en qué página aparece el resultado, preferiblemente mostrando un fragmento del texto.
- El usuario pueda cerrar la pantalla mientras el procesamiento continúa en segundo plano.
- Los errores parciales no obliguen a procesar nuevamente todo el documento.
- El sistema no duplique trabajos OCR sobre el mismo archivo.
- TypeScript compile sin errores y todas las pruebas existentes continúen pasando.
- Se agreguen pruebas para pdf digital, pdf escaneado, documento parcialmente fallido y documento duplicado.

Entregables

Se requiere entregar el código fuente integrado al proyecto actual, cambios de base de datos si fueran necesarios, pruebas automatizadas, instrucciones de instalación y una explicación breve del flujo implementado. También deberá realizarse una demostración funcional con al menos un PDF de entre 30 y 50 páginas.

Perfil solicitado

Buscamos una persona con experiencia comprobable en Node.js, TypeScript, React, ocr, procesamiento de pdf, colas de trabajo y almacenamiento s3. Se valorará experiencia con Gemini, Google Document ai, aws textract, tesseract, ocrmypdf o servicios equivalentes.

https://capdmsrob-3kp7rnen.manus.space/

Al presentar la propuesta, favor indicar:

- Experiencia previa en OCR y documentos multipágina.
- Tecnología o servicio OCR recomendado y justificación.
- Tiempo estimado de desarrollo.
- Costo total del trabajo.
- Posibles costos mensuales o por página del proveedor OCR.
- Forma en que manejaría reintentos, límites y documentos parcialmente procesados.

Nota importante: no se necesita dividir el archivo en documentos individuales. El PDF completo debe permanecer como una sola unidad documental; únicamente necesitamos extraer e indexar el contenido de todas sus páginas.
