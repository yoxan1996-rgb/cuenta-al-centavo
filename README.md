# Cuenta al Centavo

Divide una cuenta con consumos individuales, descuentos y propina. Cada centavo tiene destino.

![Vista de Cuenta al Centavo con datos de ejemplo](preview.png)

## Cómo usarlo

Descarga el ZIP desde **Code → Download ZIP**, descomprímelo y abre **index.html** en un navegador moderno. No necesitas instalar dependencias.

1. Anota los nombres separados por comas.
2. Escribe un consumo por línea. Por ejemplo, `Pizza; 180; Ana, Leo` o `Postre; 75; *` para compartirlo entre todos.
3. Agrega el descuento como cantidad y la propina como porcentaje. Pulsa **Calcular reparto** y copia el resultado.

## Reglas

Los importes usan dos decimales. El cálculo se hace en centavos enteros. Se distribuye cada consumo entre quienes lo compartieron, después se aplica el descuento proporcional y por último la propina sobre el neto. Los sobrantes se reparten por mayor residuo y los empates siguen el orden de la lista.

Hasta 50 personas y 200 consumos. La herramienta no procesa pagos.

## Privacidad

Todo el cálculo ocurre en el navegador. La aplicación no usa cookies, analítica ni servicios externos. Si copias el resumen, quedará en tu portapapeles.

## Desarrollo

El cálculo está en `core.js` y la interfaz en `app.js`. Para ejecutar las pruebas con Node.js 22 o posterior usa `node --test test.js`.
