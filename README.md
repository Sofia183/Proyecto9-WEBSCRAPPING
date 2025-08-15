# PROJECT9_WEB SCRAPPING

Scraper realizado con **Puppeteer** para extraer productos paginados de [beerrepublic.es](https://beerrepublic.es).  
El script recorre **todas las páginas** de **4 secciones** del sitio y guarda por producto: **nombre**, **precio** e **imagen**.  
El resultado se guarda en `products.json`, **separado por sección**.

---

## Secciones scrapeadas

> Estas URLs y su paginación están configuradas en `scraper.js` (array `sections`).

1. **Cervezas nacionales**  
   URL: `https://beerrepublic.es/cervezas-nacionales-9`  
   Páginas configuradas: **8**

2. **Cervezas de importación**  
   URL: `https://beerrepublic.es/cervezas-importacion-3`  
   Páginas configuradas: **8**

3. **Merchandising de marcas de cerveza**  
   URL: `https://beerrepublic.es/merchandising-marcas-cerveza-74`  
   Páginas configuradas: **2**

4. **Packs de cervezas**  
   URL: `https://beerrepublic.es/packs-de-cervezas-137`  
   Páginas configuradas: **3**

> Si el sitio cambia y una sección tiene más/menos páginas, ajusta `totalPages` en `scraper.js`.

---

## Salida (`products.json`)

El archivo final contiene un objeto con 4 claves (una por sección).  
Ejemplo de estructura:

```json
{
  "cervezas_nacionales": [
    {
      "name": "Nombre del producto",
      "price": "9,99 €",
      "image": "https://beerrepublic.es/ruta/imagen.jpg"
    }
  ],
  "cervezas_importacion": [
    {
      "name": "Nombre del producto",
      "price": "4,50 €",
      "image": "https://beerrepublic.es/ruta/imagen.jpg"
    }
  ],
  "merchandising": [
    {
      "name": "Camiseta Marca X",
      "price": "15,00 €",
      "image": "https://beerrepublic.es/ruta/imagen.jpg"
    }
  ],
  "packs": [
    {
      "name": "Pack Degustación 6",
      "price"
    }
  ]
}

## Secciones scrapeadas

1. **Instalar dependencias**
npm install

1. **Ejecutar el scraper**
npm run scrape

Esto abrirá el navegador (modo visible), recorrerá todas las páginas de cada sección y generará products.json en la raíz del proyecto.

## Configuración (editar secciones y páginas)

En scraper.js, ajusta el array sections si necesitas cambiar URLs o el número de páginas a recorrer:

const sections = [
  { name: 'cervezas_nacionales', url: 'https://beerrepublic.es/cervezas-nacionales-9', totalPages: 8 },
  { name: 'cervezas_importacion', url: 'https://beerrepublic.es/cervezas-importacion-3', totalPages: 8 },
  { name: 'merchandising', url: 'https://beerrepublic.es/merchandising-marcas-cerveza-74', totalPages: 2 },
  { name: 'packs', url: 'https://beerrepublic.es/packs-de-cervezas-137', totalPages: 3 }
];

## Notas
Este scraper navega página por página usando ?page=N para mayor estabilidad.

Si el sitio añadiera un popup (cookies, newsletter), el código de cierre puede añadirse en scraper.js antes de waitForSelector:
// Ejemplo básico de cierre si aparece un modal genérico
try {
  await page.evaluate(() => {
    const modal = document.querySelector('.modal, .popup, .cookie, .cookies');
    if (modal) modal.remove();
  });
} catch {}

No se requiere .env para este proyecto.
