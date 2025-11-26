const { readFileSync } = require('fs');
const { JSDOM } = require('jsdom');
const assert = require('assert');

async function loadApp() {
  const html = readFileSync('index.html', 'utf8');
  const dom = new JSDOM(html, {
    url: 'http://localhost',
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true
  });

  await new Promise((resolve) => {
    dom.window.addEventListener('DOMContentLoaded', () => resolve());
  });

  return dom;
}

(async () => {
  const dom = await loadApp();
  const { window } = dom;
  const { document } = window;

  window.localStorage.clear();

  assert.strictEqual(
    typeof window.escapeHtml,
    'function',
    'escapeHtml dovrebbe essere disponibile'
  );

  const escaped = window.escapeHtml(`Test & <ok> "quote" 'apice'`);
  assert.strictEqual(
    escaped,
    'Test &amp; &lt;ok&gt; &quot;quote&quot; &#39;apice&#39;',
    'escapeHtml deve sostituire correttamente i caratteri speciali'
  );

  const form = document.querySelector('#note-form');
  const title = document.querySelector('#title');
  const content = document.querySelector('#content');
  const colorButtons = Array.from(document.querySelectorAll('.color-btn'));
  const notesGrid = document.querySelector('#notes');
  const count = document.querySelector('#count');

  colorButtons[1].dispatchEvent(new window.Event('click', { bubbles: true }));
  title.value = '<Titolo>'; 
  content.value = "Contenuto <script>alert('x')</script>";

  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));

  const noteCard = notesGrid.querySelector('.note');
  assert.ok(noteCard, 'Dopo il submit deve apparire una nota');
  assert.strictEqual(noteCard.querySelector('h3').innerHTML, '&lt;Titolo&gt;');
  assert.ok(
    noteCard.querySelector('p').innerHTML.includes('&lt;script&gt;alert('),
    'Il contenuto deve essere sanificato e mostrato come testo'
  );
  const bgColor = window.getComputedStyle(noteCard).backgroundColor;
  assert.strictEqual(bgColor, 'rgb(224, 242, 254)', 'Il colore scelto deve essere applicato alla nota');
  assert.strictEqual(count.textContent.trim(), '1 appunto');

  const saved = JSON.parse(window.localStorage.getItem('taccuino-notes'));
  assert.ok(Array.isArray(saved) && saved.length === 1, 'La nota deve essere salvata in localStorage');

  console.log('Tutti i test sono passati.');
})();
