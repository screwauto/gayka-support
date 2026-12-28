import { getDocument, GlobalWorkerOptions } from './pdfjs/pdf.min.js';

GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.js', import.meta.url).href;
const viewer = document.querySelector('.pdf-viewer');
const status = viewer.querySelector('[role="status"]');
const zoom = document.querySelector('#pdf-zoom');
const [smaller, larger] = zoom.querySelectorAll('button');
const levels = [100, 125, 150, 200, 250, 300];
let level = 0;

function resize(step) {
  level += step;
  const width = levels[level] + '%';
  viewer.style.setProperty('--zoom', width);
  zoom.querySelector('output').value = width;
  smaller.disabled = level === 0;
  larger.disabled = level === levels.length - 1;
}

smaller.onclick = () => resize(-1);
larger.onclick = () => resize(1);

async function showDocument() {
  status.textContent = 'Загрузка PDF…';
  const pdf = await getDocument(document.querySelector('#pdf-source').href).promise;
  for (let number = 1; number <= pdf.numPages; number++) {
    const page = await pdf.getPage(number);
    // Keep fine print sharp when zooming these single-page A4 documents.
    const viewport = page.getViewport({ scale: 2160 / page.getViewport({ scale: 1 }).width });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    canvas.setAttribute('aria-label', 'Страница ' + number + ' из ' + pdf.numPages);
    await page.render({ canvas, viewport }).promise;
    viewer.insertBefore(canvas, status);
    zoom.hidden = false;
    page.cleanup();
  }
  status.remove();
  await pdf.destroy();
}

showDocument().catch(() => {
  status.textContent = 'Не удалось показать PDF. Откройте документ по ссылке выше.';
});
