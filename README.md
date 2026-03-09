# Thermal Label Generator

A browser-based label generator for thermal printing.

## Features

- Select label size from predefined thermal label dimensions.
- Choose a predefined template or start with a custom blank design.
- Add and edit label elements:
  - Title
  - Description
  - Barcode
  - QR code
  - Price
  - Cut out price
  - Image (URL)
- Live preview of the label on the right side.
- Export print-ready output in exact selected size as:
  - PNG (with custom DPI)
  - PDF (page size matches label size in mm)

## Run

No build step is required.

1. Open `index.html` in a browser for the landing page.
2. Click `Start Editing / Creating` to open `editor.html`.
3. Use the left panel to configure the label.
4. Preview appears on the right.
5. Export as PNG or PDF.

## Notes

- Barcode generation uses JsBarcode from CDN.
- QR code generation uses qrcodejs from CDN.
- PDF export uses jsPDF from CDN.
- For image elements, use public image URLs that allow browser loading.
