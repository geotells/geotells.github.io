// Puts the Portuguese of _pt.json (Spanish text → Portuguese) beside every
// data-es in the pages, as data-pt (and data-es-alt / data-es-done as
// data-pt-alt / data-pt-done); lang.js swaps it in on Portuguese phones.
// Run after editing a page or _build.js:
//
//   node _pt.js
//
// A Spanish text with no Portuguese stops it, naming the text.
const fs = require('fs');

const pt = JSON.parse(fs.readFileSync('_pt.json', 'utf8'));
const dec = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const pages = ['index.html', 'd.html', 'w.html', 's.html', 'privacy.html', 'importar.html', 'delete-account.html'];
let missing = 0;
for (const page of pages) {
  let html = fs.readFileSync(page, 'utf8');
  // Done before: start again from the Spanish.
  html = html.replace(/ data-pt(-alt|-done)?="[^"]*"/g, '');
  html = html.replace(/data-es(-alt|-done)?="([^"]*)"/g, (all, kind = '', es) => {
    const text = pt[dec(es)];
    if (text == null) {
      console.log(`${page}: no Portuguese for "${dec(es)}"`);
      missing++;
      return all;
    }
    return `${all} data-pt${kind}="${esc(text)}"`;
  });
  fs.writeFileSync(page, html);
}
process.exitCode = missing ? 1 : 0;
