const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: false, slowMo: 50 });
  const page = await browser.newPage();

  console.log("✅ Puppeteer cargado desde:", require.resolve('puppeteer'));

  const allData = {
    cervezas_nacionales: [],
    cervezas_importacion: [],
    merchandising: [],
    packs: [],
  };

  const sections = [
    {
      name: 'cervezas_nacionales',
      url: 'https://beerrepublic.es/cervezas-nacionales-9',
      totalPages: 8,
    },
    {
      name: 'cervezas_importacion',
      url: 'https://beerrepublic.es/cervezas-importacion-3',
      totalPages: 8,
    },
    {
      name: 'merchandising',
      url: 'https://beerrepublic.es/merchandising-marcas-cerveza-74',
      totalPages: 2,
    },
    {
      name: 'packs',
      url: 'https://beerrepublic.es/packs-de-cervezas-137',
      totalPages: 3,
    }
  ];

  for (const section of sections) {
    console.log(`📦 Scrapeando sección: ${section.name}`);

    for (let pageNum = 1; pageNum <= section.totalPages; pageNum++) {
      const pageUrl = `${section.url}?page=${pageNum}`;
      console.log(`🔹 Página ${pageNum} - ${pageUrl}`);

      await page.goto(pageUrl, { waitUntil: 'networkidle2' });
      await page.waitForSelector('.thumbnail-container');

      const products = await page.evaluate(() => {
        const items = document.querySelectorAll('.thumbnail-container');
        const data = [];

        items.forEach(item => {
          const name = item.querySelector('span.h3 a')?.innerText.trim() || '';
          const price = item.querySelector('.price')?.innerText.trim() || '';
          const image = item.querySelector('img')?.src || '';
          data.push({ name, price, image });
        });

        return data;
      });

      allData[section.name].push(...products);
    }

    console.log(`✅ Sección completada: ${section.name} - Total productos: ${allData[section.name].length}`);
  }

  fs.writeFileSync('products.json', JSON.stringify(allData, null, 2));
  console.log('✅ Archivo products.json generado con éxito.');

  await browser.close();
})();
