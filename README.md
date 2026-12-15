# Numerador

App para numerar en lote (hasta 10 campos, rangos, giro 0/90/180/270, fondo JPG/PNG/PDF) y generar PDF livianos por tandas para imprimir.

- Web: https://numerador-delta.vercel.app
- `index.html`: la app completa (un solo archivo).
- `electron/`: configuración para compilar la versión de escritorio para Windows. Para compilarla, se copian `index.html` y las librerías `pdf-lib.min.js`, `pdf.min.js` y `pdf.worker.min.js` a esa carpeta.
