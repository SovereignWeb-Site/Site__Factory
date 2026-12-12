// Render delivery/map.html to delivery/map.pdf (A4) in Chromium: node tools/pdf.js
const {chromium} = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, '..', 'delivery', 'map.html'));
  await p.pdf({path: path.join(__dirname, '..', 'delivery', 'map.pdf'), format: 'A4', margin: {top: '16mm', bottom: '16mm', left: '14mm', right: '14mm'}, printBackground: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#777">Portuguese traditional music: a map · draft · page <span class="pageNumber"></span> of <span class="totalPages"></span></div>'});
  await b.close(); console.log('delivery/map.pdf written'); })();
