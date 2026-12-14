# Historial de chat Workana (hasta 13-dic-2026)

Copia literal del chat de Workana tal como se pegó. Fechas relativas ("2 weeks ago", "3 days ago") son relativas al 13-dic-2026.

---

Bid amount: BRL 745.07


Time for delivery: 2 semanas

Description

hola, qué tal?
me gustó mucho tu proyecto y ya desarrollé dos muy parecidos a lo que describes, uno de ellos un gestor documental con OCR multipágina para facturas y expedientes. antes que nada queria preguntarte algo, cuál es el resultado principal que buscan lograr con esta mejora? entender eso me ayuda a dirigir la solución exactamente a lo que más importa, que es tu expectativa. con más de 13 años trabajando como desarrollador de software senior, ya entregué más de 78 proyectos de SaaS, IA, aplicaciones en la nube y soluciones web y mobile. a lo largo de mi trayectoria tuve la oportunidad de trabajar en grandes multinacionales de tecnología como Nubank, Stefanini, Mercado Livre, Magazine Luiza y CI&T, lo que fortaleció mi visión estratégica y la capacidad de entregar soluciones robustas y escalables
el detalle que decide este proyecto no es el OCR en sí. Gemini lee muy bien una página escaneada. el punto crítico es cómo se parte el trabajo. si mandas el PDF de 50 páginas completo en una sola llamada al modelo, la respuesta puede llegar truncada, se pierde la referencia de página y si algo falla toca pagar todo de nuevo. además la librería pdf lib no lee la capa de texto, sirve para manipular el archivo pero no para extraer contenido. la forma correcta es un pipeline por página. primero pdfjs extrae el texto digital de cada página y mide si es suficiente, solo las páginas sin texto se rasterizan y van a Gemini una por una, y cada resultado se guarda en una tabla de páginas con número, texto, estado e intentos. y aquí está lo bonito, eso resuelve de una vez la búsqueda con número de página y fragmento, el reintento solo de lo que falló y el ahorro de costos que pediste, sin dividir nunca el PDF, que sigue siendo un solo documento en S3
mi enfoque es siempre el mismo, construir soluciones que resuelvan problemas reales y generen impacto medible. así puedo contribuir con tu proyecto
detección del total de páginas y clasificación de cada una entre texto digital y escaneada, usando la capa original cuando existe y OCR solo donde hace falta
OCR con el servicio Gemini que ya tienen integrado, página por página, porque ya está en producción, entiende bien facturas y documentos en español y evita sumar otro proveedor. si en algún momento quieren costo cero por página, Tesseract entra como respaldo en el mismo worker
tabla relacionada de páginas con texto y orden conservado, más el texto completo consolidado en ocrText, todo con migración en Drizzle
búsqueda por cualquier palabra, RTN, identidad, monto o referencia, devolviendo el documento, la página y un fragmento con el texto encontrado
procesamiento en segundo plano sobre la cola que ya existe, con progreso tipo procesando página 18 de 50 vía tRPC, pudiendo cerrar la pantalla sin problema
estados pendiente, procesando, completado, completado con advertencias y error, con reintento solo de las páginas fallidas y backoff exponencial con límite de intentos
deduplicación usando el hash SHA 256 existente, sin crear trabajos repetidos sobre el mismo archivo
límites de tamaño, cantidad de páginas, timeout por página y concurrencia controlada para no reventar la memoria del servidor
pruebas en Vitest para PDF digital, escaneado, parcialmente fallido y duplicado, TypeScript compilando sin errores, documentación breve y demo con un PDF de 30 a 50 páginas
además trabajo en alianza con profesionales con experiencia en diseño y marketing, lo que me permite entregar soluciones más completas, desde UX/UI, landing pages y sitios institucionales hasta identidad visual, garantizando no solo el funcionamiento técnico sino tambien la experiencia y el posicionamiento de tu producto en el mercado digital
algunas preguntas para cerrar
1. la búsqueda actual usa LIKE, FULLTEXT de MySQL o algo propio? como usan TiDB, quiero confirmar qué tipo de índice soporta su versión antes de definir la estrategia
2. tienen algunos PDFs reales de ejemplo, uno digital y uno escaneado? con eso calibro desde el primer día el umbral que decide qué página va a OCR
el costo total y el valor por página del proveedor van en los campos de la propuesta y te los detallo en el chat de Workana. por favor envíame un mensaje en el chat de Workana para conversar el proyecto con más detalle, después te mando el plan exacto de cómo voy a trabajar. estoy disponible para empezar hoy mismo

2 weeks ago 
The project details have been modified by C.. Please revisit the project specifications, and ask any questions you may have.


2 weeks ago
Solo una cosa rápida antes de avanzar, el año pasado hice algo muy parecido para una empresa de cobranzas que guardaba expedientes de hasta 80 páginas en S3, y el problema era igual al de ustedes, el texto de la página 40 simplemente no existía para la búsqueda. Lo resolví con extracción por página, OCR solo en las páginas escaneadas y una tabla de páginas indexada, y el gasto en OCR bajó bastante porque la mayoría de los PDFs ya traían texto digital

2 weeks ago 
Una idea que me gustaría sumar a la plataforma es normalizar los datos clave al indexar, guardando RTN, identidad y montos tambien sin guiones ni espacios. Así quien busca el RTN pegado o con separadores encuentra el documento igual, que es justo donde el OCR suele fallar en la práctica

2 weeks ago 
Otra mejora simple es que al hacer clic en el resultado el visor abra el PDF directo en la página encontrada con el fragmento resaltado, sin que el usuario tenga que buscar a mano dentro de las 50 páginas. Estoy disponible para empezar hoy mismo y te detallo cómo lo armaría en el chat de Workana

2 weeks ago 
Este es crearlo

2 weeks ago
Hola

2 weeks ago 
Tienes muestra

2 weeks ago
Hazla propuesta

2 weeks ago
250usd ok?

2 weeks ago 
The project details have been modified by C.. Please revisit the project specifications, and ask any questions you may have.


2 weeks ago
The project details have been modified by C.. Please revisit the project specifications, and ask any questions you may have.


2 weeks ago
Proposal
BRL 1,258.22
Bid amount: BRL 1,258.22

/ Accepted on: December 10, 2026 09:56


Description

hola, qué tal?
me gustó mucho tu proyecto y ya desarrollé dos muy parecidos a lo que describes, uno de ellos un gestor documental con OCR multipágina para facturas y expedientes. antes que nada queria preguntarte algo, cuál es el resultado principal que buscan lograr con esta mejora? entender eso me ayuda a dirigir la solución exactamente a lo que más importa, que es tu expectativa. con más de 13 años trabajando como desarrollador de software senior, ya entregué más de 78 proyectos de SaaS, IA, aplicaciones en la nube y soluciones web y mobile. a lo largo de mi trayectoria tuve la oportunidad de trabajar en grandes multinacionales de tecnología como Nubank, Stefanini, Mercado Livre, Magazine Luiza y CI&amp;T, lo que fortaleció mi visión estratégica y la capacidad de entregar soluciones robustas y escalables
el detalle que decide este proyecto no es el OCR en sí. Gemini lee muy bien una página escaneada. el punto crítico es cómo se parte el trabajo. si mandas el PDF de 50 páginas completo en una sola llamada al modelo, la respuesta puede llegar truncada, se pierde la referencia de página y si algo falla toca pagar todo de nuevo. además la librería pdf lib no lee la capa de texto, sirve para manipular el archivo pero no para extraer contenido. la forma correcta es un pipeline por página. primero pdfjs extrae el texto digital de cada página y mide si es suficiente, solo las páginas sin texto se rasterizan y van a Gemini una por una, y cada resultado se guarda en una tabla de páginas con número, texto, estado e intentos. y aquí está lo bonito, eso resuelve de una vez la búsqueda con número de página y fragmento, el reintento solo de lo que falló y el ahorro de costos que pediste, sin dividir nunca el PDF, que sigue siendo un solo documento en S3
mi enfoque es siempre el mismo, construir soluciones que resuelvan problemas reales y generen impacto medible. así puedo contribuir con tu proyecto
detección del total de páginas y clasificación de cada una entre texto digital y escaneada, usando la capa original cuando existe y OCR solo donde hace falta
OCR con el servicio Gemini que ya tienen integrado, página por página, porque ya está en producción, entiende bien facturas y documentos en español y evita sumar otro proveedor. si en algún momento quieren costo cero por página, Tesseract entra como respaldo en el mismo worker
tabla relacionada de páginas con texto y orden conservado, más el texto completo consolidado en ocrText, todo con migración en Drizzle
búsqueda por cualquier palabra, RTN, identidad, monto o referencia, devolviendo el documento, la página y un fragmento con el texto encontrado
procesamiento en segundo plano sobre la cola que ya existe, con progreso tipo procesando página 18 de 50 vía tRPC, pudiendo cerrar la pantalla sin problema
estados pendiente, procesando, completado, completado con advertencias y error, con reintento solo de las páginas fallidas y backoff exponencial con límite de intentos
deduplicación usando el hash SHA 256 existente, sin crear trabajos repetidos sobre el mismo archivo
límites de tamaño, cantidad de páginas, timeout por página y concurrencia controlada para no reventar la memoria del servidor
pruebas en Vitest para PDF digital, escaneado, parcialmente fallido y duplicado, TypeScript compilando sin errores, documentación breve y demo con un PDF de 30 a 50 páginas
además trabajo en alianza con profesionales con experiencia en diseño y marketing, lo que me permite entregar soluciones más completas, desde UX/UI, landing pages y sitios institucionales hasta identidad visual, garantizando no solo el funcionamiento técnico sino tambien la experiencia y el posicionamiento de tu producto en el mercado digital
algunas preguntas para cerrar
1. la búsqueda actual usa LIKE, FULLTEXT de MySQL o algo propio? como usan TiDB, quiero confirmar qué tipo de índice soporta su versión antes de definir la estrategia
2. tienen algunos PDFs reales de ejemplo, uno digital y uno escaneado? con eso calibro desde el primer día el umbral que decide qué página va a OCR
el costo total y el valor por página del proveedor van en los campos de la propuesta y te los detallo en el chat de Workana. por favor envíame un mensaje en el chat de Workana para conversar el proyecto con más detalle, después te mando el plan exacto de cómo voy a trabajar. estoy disponible para empezar hoy mismo

2 weeks ago 
Envíame tu muestra de trabajo

2 weeks ago
Claro CAP

2 weeks ago 
Attachments:
CAP.mp4 
2 weeks ago 
Hola CAP

2 weeks ago 
Hola CAP

2 weeks ago 
Attachments:
CAP1.mp4 
2 weeks ago 
Attachments:
CAP2.mp4 
2 weeks ago 
The bid made by Davi José da Silva has been accepted and the project has entered the escrow stage.

During this stage, no work should be done until C. makes the full payment of the bid, which will be held in escrow.

Once the escrow process is completed, both parties are notified and work can begin.


3 days ago
Hola

3 days ago 
Gracias

3 days ago 
Hola CAP

3 days ago 
Vi que aceptaste la propuesta, muchas gracias por la confianza

3 days ago 
Apenas se confirme, arranco ese mismo día con la migración de la tabla de páginas y el worker

3 days ago 
Ya tengo listo el diseño de las pantallas, búsqueda con página, mapa de páginas, progreso y reintentos

3 days ago 
Te lo muestro apenas se active el proyecto

3 days ago 
Solo falta el depósito en garantía en Workana para que el proyecto quede activo
El dinero queda retenido por Workana y no me llega hasta que apruebes la entrega, así que estás protegido

3 days ago 
Ya está listo

Yesterday
wow Gracias CAP

Yesterday 
Avanzamos ?

Just now
