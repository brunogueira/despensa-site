/* Comum às duas propostas: tema (automático, claro, escuro) e a leitura da nota de exemplo. Sem biblioteca, sem rede. */
(function () {
  'use strict';
  var d = document.documentElement;
  d.classList.add('js');
  var reduz = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Tema ---- */
  var t = null;
  try { t = localStorage.getItem('tema'); } catch (e) {}
  if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
  function nomeTema(x) { return x === 'light' ? 'claro' : x === 'dark' ? 'escuro' : 'automático, segue o aparelho'; }
  window.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('tema-btn');
    if (!b) return;
    var ordem = ['auto', 'light', 'dark'];
    function pinta(x) {
      b.setAttribute('data-tema', x);
      var prox = ordem[(ordem.indexOf(x) + 1) % 3];
      b.setAttribute('aria-label', 'Tema: ' + nomeTema(x) + '. Mudar para ' + (prox === 'auto' ? 'automático' : nomeTema(prox)));
    }
    pinta(d.getAttribute('data-theme') || 'auto');
    b.hidden = false;
    b.addEventListener('click', function () {
      var atual = d.getAttribute('data-theme') || 'auto';
      var prox = ordem[(ordem.indexOf(atual) + 1) % 3];
      if (prox === 'auto') d.removeAttribute('data-theme'); else d.setAttribute('data-theme', prox);
      try { if (prox === 'auto') localStorage.removeItem('tema'); else localStorage.setItem('tema', prox); } catch (e) {}
      pinta(prox);
    });
  });

  /* ---- Leitura da nota ----
     Despensa.nota(raiz, { aoLer, aoReiniciar }): o botão [data-ler] varre a nota com o feixe; cada linha ganha marca e check
     quando o feixe passa por ela. Com "reduzir movimento", tudo acontece de uma vez. */
  var D = 1500;
  function nota(raiz, opts) {
    opts = opts || {};
    var papel = raiz.querySelector('.paper');
    var btn = raiz.querySelector('[data-ler]');
    var rotulo = btn.querySelector('.rot');
    var alvos = [].slice.call(papel.querySelectorAll('.r, .cpf, .tot'));
    var beam = papel.querySelector('.beam');
    var timers = [];
    function medida(el) { var y = el.offsetHeight / 2, n = el; while (n && n !== papel) { y += n.offsetTop; n = n.offsetParent; } return y / papel.offsetHeight; }
    function reinicia() {
      timers.forEach(clearTimeout); timers = [];
      alvos.forEach(function (a) { a.classList.remove('lida'); });
      raiz.setAttribute('data-estado', 'parado');
      rotulo.textContent = 'Escanear a nota';
      btn.disabled = false;
      if (opts.aoReiniciar) opts.aoReiniciar();
    }
    function termina() {
      raiz.setAttribute('data-estado', 'lida');
      rotulo.textContent = 'Ler de novo';
      btn.disabled = false;
      if (opts.aoLer) opts.aoLer();
    }
    function ler() {
      if (raiz.getAttribute('data-estado') === 'lida') { reinicia(); return; }
      btn.disabled = true;
      if (reduz.matches) { alvos.forEach(function (a) { a.classList.add('lida'); }); termina(); return; }
      raiz.setAttribute('data-estado', 'lendo');
      rotulo.textContent = 'Lendo…';
      if (beam && beam.animate) {
        beam.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: 1, offset: .06 }, { opacity: 1, offset: .94 }, { transform: 'translateY(100%)', opacity: 0 }], { duration: D, easing: 'linear' });
      }
      alvos.forEach(function (a) { timers.push(setTimeout(function () { a.classList.add('lida'); }, medida(a) * D)); });
      timers.push(setTimeout(termina, D + 250));
    }
    btn.addEventListener('click', ler);
    raiz.setAttribute('data-estado', 'parado');
    return { ler: ler, reinicia: reinicia };
  }
  window.Despensa = { nota: nota, reduz: function () { return reduz.matches; } };

  /* ---- "Dispara quando aparece": [data-ao-ver] ganha .ver uma vez ---- */
  window.addEventListener('DOMContentLoaded', function () {
    var els = document.querySelectorAll('[data-ao-ver]');
    if (!('IntersectionObserver' in window) || reduz.matches) { els.forEach(function (e) { e.classList.add('ver'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ver'); io.unobserve(e.target); } });
    }, { threshold: .35 });
    els.forEach(function (e) { io.observe(e); });
  });
})();
