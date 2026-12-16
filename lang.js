// Spanish for Spanish-speaking phones, Portuguese for Portuguese-speaking
// ones, English for everyone else.
(function () {
  var language = (navigator.language || '').toLowerCase().slice(0, 2);
  if (language !== 'es' && language !== 'pt') return;
  document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'es';
  document.querySelectorAll('[data-' + language + ']').forEach(function (el) {
    // Our own text, with <b> for the words to look for on screen.
    el.innerHTML = el.getAttribute('data-' + language);
  });
})();
