(function () {
  var D = window.WRAPPED, site = D.site, months = D.months, contain = D.contain || [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ---- header ----
  var total = months.reduce(function (s, m) { return s + m.photos.length; }, 0);
  var filled = months.filter(function (m) { return m.photos.length; }).length;
  document.title = site.title + ' - ' + site.author;
  document.getElementById('kicker').textContent = site.barkada.toUpperCase();
  document.getElementById('subtitle').textContent = site.subtitle;
  document.getElementById('meta').textContent = 'by ' + site.author + ' \u00B7 ' + filled + '/12 months \u00B7 ' + total + ' photos';

  // ---- nav + sections ----
  var nav = document.getElementById('monthnav'), main = document.getElementById('months');
  months.forEach(function (m, i) {
    var a = el('a', '', m.abbr);
    a.href = '#' + m.folder; a.dataset.target = m.folder; a.style.setProperty('--c', m.color);
    nav.appendChild(a);

    var sec = el('section', 'month'); sec.id = m.folder; sec.style.setProperty('--c', m.color);

    var panel = el('div', 'panel');
    panel.appendChild(el('span', 'idx', String(i + 1).padStart(2, '0') + ' / 12'));
    panel.appendChild(el('h2', '', m.abbr));
    panel.appendChild(el('span', 'year', '2026'));
    sec.appendChild(panel);

    var grid = el('div', 'photos n' + Math.min(m.photos.length, 4));
    if (m.photos.length) {
      m.photos.forEach(function (file, k) {
        var src = 'photos/' + m.folder + '/' + file;
        var fig = el('figure', 'ph' + (contain.indexOf(file) > -1 ? ' contain' : ''));
        var link = el('a', 'lb'); link.href = src;
        var img = document.createElement('img');
        img.src = src; img.loading = 'lazy'; img.decoding = 'async'; img.alt = m.name + ' photo ' + (k + 1);
        link.appendChild(img); fig.appendChild(link);
        grid.appendChild(fig);
      });
    } else {
      var np = el('div', 'nophoto'); np.appendChild(el('strong', '', 'No photos yet'));
      grid.appendChild(np);
    }
    sec.appendChild(grid);
    main.appendChild(sec);
  });

  // ---- active month in the sticky nav (horizontal scroll only, never touches page scroll) ----
  var links = {}, current = null;
  nav.querySelectorAll('a').forEach(function (a) { links[a.dataset.target] = a; });
  function setActive(id) {
    if (id === current || !links[id]) return;
    current = id;
    Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
    var a = links[id]; a.classList.add('active');
    nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
  }
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.month').forEach(function (s) { spy.observe(s); });
  }

  // ---- lightbox (per month) ----
  var lb = document.getElementById('lightbox'), img = lb.querySelector('img');
  var set = [], pos = 0;
  function show() { var a = set[pos]; img.src = a.href; img.alt = a.querySelector('img').alt; }
  function open(a) { set = Array.prototype.slice.call(a.closest('.photos').querySelectorAll('a.lb')); pos = set.indexOf(a); show(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; img.removeAttribute('src'); document.body.style.overflow = ''; }
  function step(d) { pos = (pos + d + set.length) % set.length; show(); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a.lb'); if (a) { e.preventDefault(); open(a); }
  });
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.prev').onclick = function () { step(-1); };
  lb.querySelector('.next').onclick = function () { step(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });

  // jump to hash after rendering (sections are built by JS)
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
