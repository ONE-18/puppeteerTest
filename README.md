# HTML → PDF con Puppeteer (TypeScript)

Instrucciones rápidas para ejecutar el ejemplo.

Instalación:

```bash
npm install
```

Instalar dependencias de desarrollo (si no están instaladas automáticamente):

```bash
npm install -D typescript ts-node @types/node
```

Ejecutar en modo desarrollo (sin compilar):

```bash
npx ts-node src/index.ts
```

Compilar y ejecutar:

```bash
npx tsc
node dist/index.js
```

La salida por defecto generará `example.pdf` en la raíz del proyecto.

Uso
----

Genera un PDF en tamaño A4 desde un archivo HTML local:

```bash
npm run pdf -- <ruta/al/archivo.html> [ruta/de/salida.pdf]
```

Ejemplo:

```bash
npm run pdf -- src/example.html ./example.pdf
```
