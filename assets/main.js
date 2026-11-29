// JUMA Webdesign – Menü, Einblenden, Ablauf-Fortschritt, WhatsApp-Auswahl. Keine Cookies, kein Tracking.
(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var WA = 'https://wa.me/4917680257270?text=';

  // Kopfzeile beim Scrollen
  var nav = document.querySelector('.nav');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobiles Menü
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.mnav a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); document.body.style.overflow = ''; burger.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Einblenden
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // Ablauf: Schritte nacheinander aktivieren
  var steps = document.querySelector('.steps');
  if (steps && 'IntersectionObserver' in window) {
    var list = steps.querySelectorAll('.step');
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        so.disconnect();
        list.forEach(function (s, i) {
          setTimeout(function () {
            s.classList.add('on');
            steps.style.setProperty('--p', (i / (list.length - 1) * 100) + '%');
          }, 250 + i * 450);
        });
      });
    }, { threshold: 0.35 });
    so.observe(steps);
  }

  // WhatsApp-Auswahl
  var picker = document.querySelector('[data-picker]');
  if (picker) {
    var btn = picker.querySelector('[data-wa]');
    function update() {
      var c = picker.querySelector('input:checked');
      var msg = c ? c.getAttribute('data-msg') : 'Hallo JUMA, ich interessiere mich für eine Website für mein Restaurant.';
      btn.href = WA + encodeURIComponent(msg);
    }
    picker.addEventListener('change', update);
    update();
  }

  // Kontaktformular: öffnet WhatsApp mit allen Angaben (es wird nichts auf einem Server gespeichert)
  var form = document.querySelector('[data-form]');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var f = new FormData(form);
      var lines = ['Hallo JUMA, hier meine Anfrage:', 'Name: ' + (f.get('name') || ''), 'Restaurant: ' + (f.get('betrieb') || ''), 'Paket: ' + (f.get('paket') || ''), 'Nachricht: ' + (f.get('nachricht') || '')];
      window.open(WA + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  // Jahr in der Fußzeile
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
