const PDFDocument = require('pdfkit');
const fs = require('fs');

const OUTPUT = 'Synapse_vs_PlaceStart.pdf';

const brand = {
  primary: '#ff4d4f',
  dark: '#1b1f3b',
  gray: '#5c627a'
};

const tableRows = [
  ['Позиционирование', 'Synapse: «Помогаем бизнесу расти», упор на комплексный digital и лидогенерацию.', 'Place Start: «Создание сайтов под ключ», премиальная разработка и дизайн.'],
  ['Соц. доказательство', '1000+ постоянных клиентов, отзывы из разных отраслей.', 'Награды Рейтинга Рунета 2024, 10 лет опыта, сертификации Bitrix24, VK Ads, Яндекс.'],
  ['Продукт', 'Сайт + трафик + рост конверсии, регулярная оптимизация.', 'Кастомные сайты/интернет-магазины, подробный процесс (аудит → дизайн → разработка).'],
  ['Сильные стороны', 'Комплексные услуги, работа с рекламой и аналитикой.', 'Сильный витринный продукт, портфолио 130+ кейсов, чёткий процесс.' ],
  ['Зоны роста', 'Нужны кейсы с цифрами, награды, более явные CTA, отраслевые пакеты.', 'Мало упора на постоянный маркетинг и retainer‑модели после запуска.'],
  ['Рекомендации', 'Добавить кейсы, описать процессы, усилить CTA, показать специализации.', 'Расширить услуги по перфомансу и сопровождению, подчеркнуть результаты кампаний.']
];

function drawHeader(doc) {
  doc.rect(0, 0, doc.page.width, 110).fill(brand.dark);
  doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(26).text('Synapse vs Place Start', 40, 35);
  doc.fontSize(12).font('Helvetica').text('Сравнительный анализ конкурентов · март 2026', 40, 70);
  doc.moveDown();
  doc.fillColor('#000000');
}

function drawIntro(doc) {
  doc.moveDown(1.2);
  doc.fillColor(brand.primary).font('Helvetica-Bold').fontSize(16).text('Краткие выводы');
  doc.moveDown(0.5);
  doc.fillColor('#000000').font('Helvetica').fontSize(12);
  const bulletPoints = [
    'Synapse выигрывает в комплексном маркетинге и лидогенерации.',
    'Place Start подчёркивает экспертизу в премиальной разработке и награды.',
    'Для усиления позиции Synapse нужны кейсы с цифрами, отраслевые предложения и наглядный процесс.',
    'Для борьбы с Place Start важно подчеркнуть сопровождение клиентов после запуска и ROI от маркетинга.'
  ];
  bulletPoints.forEach(point => {
    doc.circle(40, doc.y + 5, 3).fill(brand.primary);
    doc.fillColor('#000000').text('   ' + point, 50, doc.y - 5, { width: doc.page.width - 90 });
    doc.moveDown(0.5);
  });
}

function drawTable(doc) {
  const startY = doc.y + 10;
  const colX = [40, 160, 310];
  const colWidth = [110, 140, doc.page.width - 360];
  doc.moveTo(40, startY).lineTo(doc.page.width - 40, startY).strokeColor(brand.primary).lineWidth(2).stroke();
  doc.moveDown(0.5);

  tableRows.forEach((row, idx) => {
    const rowHeight = 80;
    if (doc.y + rowHeight > doc.page.height - 80) {
      doc.addPage();
      drawHeader(doc);
      doc.y = 140;
    }
    doc.fillColor(brand.primary).font('Helvetica-Bold').text(row[0], colX[0], doc.y, { width: colWidth[0] });
    doc.fillColor('#000000').font('Helvetica').text(row[1], colX[1], doc.y, { width: colWidth[1] });
    doc.text(row[2], colX[2], doc.y, { width: colWidth[2] });
    doc.moveDown(2.5);
    if (idx < tableRows.length - 1) {
      doc.strokeColor('#e0e0e0').lineWidth(1)
        .moveTo(40, doc.y).lineTo(doc.page.width - 40, doc.y).stroke();
      doc.moveDown(0.5);
    }
  });
}

function drawFooter(doc) {
  doc.fontSize(10).fillColor(brand.gray);
  doc.text('Подготовлено Шуруп · Synapse · март 2026', 40, doc.page.height - 60);
}

function createPdf() {
  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(fs.createWriteStream(OUTPUT));
  drawHeader(doc);
  doc.moveDown(2);
  drawIntro(doc);
  doc.moveDown(1.2);
  drawTable(doc);
  drawFooter(doc);
  doc.end();
}

createPdf();
console.log('PDF создан:', OUTPUT);
