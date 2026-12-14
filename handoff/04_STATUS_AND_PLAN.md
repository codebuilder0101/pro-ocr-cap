# CAP-OCR (archiva.hn multipage OCR): status and plan

Last updated: Dec 14, 2026

## The deal

- **Platform:** Workana. Freelancer profile: Davi José da Silva. Project ID in the S3 link: 3647909.
- **Client:** "C." / Grupo Empresarial CAP, Honduras. Contact person: Sindy Castro, Gerente General. She writes in Spanish and has more projects lined up.
- **Accepted bid:** BRL 1,258.22, delivery in 2 weeks. Accepted Dec 10, 2026 at 09:56.
- **Status on Dec 14, 2026:** Workana is still validating the escrow payment, so the project is **not yet "in progress"**. Davi told the client he started working two days ago.

## Rules for this client

- **Keep money on Workana.** The client asked about PayPal; keep this project's payment and delivery approval inside Workana.
- **No contact details outside Workana before the project is active.** The client already has WhatsApp contact with Davi.
- **No code or deliverables before escrow is confirmed.** Keep the work on your own machine until then.
- **Ask for dev credentials,** not production ones, for the database, S3 and Gemini.
- **Message style:** client messages are in Spanish, casual and conversational. Use short lines and no numbered lists, bullets or headings. Davi's preference: "don't use systematic structure message, write in chatting style natural message".

## Still needed from the client

1. Access to the codebase (GitHub, GitLab or a zip).
2. A dev environment, or dev values for the DB, S3 and Gemini.
3. Sample PDFs: one digital, one scanned, and one long (30 to 50 pages) for the demo.
4. How search works today (LIKE, FULLTEXT or something else) and their TiDB/MySQL version.

## Technical plan (as promised in the proposal)

This adds multipage processing to the existing system. It does not rebuild the system.

**Pipeline, page by page:**
1. Read the PDF from S3. Use pdf-lib only to manipulate the file; it can't read text.
2. For each page, call pdf.js `getTextContent()` and measure how much text the page has. A page with enough text counts as digital; otherwise it's scanned. Calibrate the threshold on real samples.
3. Rasterize only the scanned pages and send them to the existing internal Gemini service **one page per call**. That keeps the page reference and avoids truncated answers, and a failure only costs that page.
4. Save each result in the new `document_pages` table: documentId, pageNumber, source (digital/ocr), text, status, attempts, error.
5. Combine all page text, in page order, into `documents.ocrText`.

**States** (`ocrStatus`): pendiente → procesando → completado | completado con advertencias (some pages failed) | error.

**Progress:** add `pageCount`, `pagesDone`, `pagesFailed` and `processingStartedAt` to `documents`. tRPC exposes "Procesando página X de N". The job runs in the background on the existing queue, so the user can close the screen.

**Retry:** retry only the failed pages, with backoff of 2 s, 8 s and 32 s and a maximum of 3 attempts.

**Duplicates:** use the existing SHA-256 hash. If a document with the same hash already exists, or a job for it is already running, don't create a new OCR job.

**Limits** (proposed defaults):
- **Size:** 60 MB per file.
- **Pages:** 50 per document.
- **Time per page:** 90 s.
- **Time per document:** 15 min.
- **Concurrency:** 4 pages at a time.
- **Memory:** rasterize one page at a time to keep memory use bounded.

**Search:** search any word, RTN, identity number (DNI), amount or reference. Results show the document, the page number and a text snippet. Store normalized copies of RTN, DNI and amounts without dashes or spaces, so `0801-1990-123456`, `0801 1990 123456` and `08011990123456` all match. Clicking a result opens the viewer at that page with the match highlighted. The index type (FULLTEXT or LIKE) depends on what their TiDB version supports.

**OCR provider:** the existing Gemini service is recommended because it's already integrated and handles Spanish invoices well. Tesseract can be a zero-cost fallback in the same worker. Also mentioned in the proposal: Google Document AI and AWS Textract.

**Tests (Vitest):** digital PDF, scanned PDF, partially failed document, and duplicate document. Also, `tsc` must compile with no errors and the existing tests must keep passing.

**Deliverables:** code integrated into their repo, the Drizzle migration, tests, install instructions, a short flow explanation, and a demo with a 30 to 50 page PDF.

## What exists in this folder

- **`design/`:** the full UI prototype, 6 static HTML pages in Spanish (Honduras). Open `design/index.html`. Pages: Inicio, Panel, Cargar, Documento, Búsqueda and Tecnología. It also has the OG image and favicons. All data is sample data. Photos are from Pexels, and the hero video was made with ffmpeg from those photos. Google Fonts need an internet connection.
- **`handoff/`:** these notes, the original description, the chat history and the client's PDF.

## Next steps

1. Wait for Workana to confirm the escrow. When it does, send the prepared email (see `03_MESSAGES_AFTER_ACCEPTANCE.md`) and show the client the design.
2. Get the repo and sample PDFs, read the current upload flow, queue, Gemini service and `ocrText`/`ocrStatus` fields, then send the client a plan in stages.
3. Build: migration → worker → progress over tRPC → retry → search → UI → tests → docs → demo.
