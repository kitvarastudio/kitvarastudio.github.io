/* Guides site script: contents list, language offer, search, picture zoom. No cookies, no tracking; localStorage only remembers the language choice. */
(function () {
  var doc = document, root = doc.documentElement;
  function store(key, value) { try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) {} return null; }
  function el(tag, cls, text) { var n = doc.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  /* Language menu: Escape and outside click close it; a picked language is remembered. */
  var menu = doc.querySelector('details.lang');
  var langLinks = doc.querySelectorAll('.lang-menu a');
  if (menu) {
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    doc.addEventListener('click', function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    Array.prototype.forEach.call(langLinks, function (a) { a.addEventListener('click', function () { store('guideLang', a.getAttribute('hreflang')); }); });
  }

  /* Language offer: a banner, never a redirect, so the page a visitor (or a search result) asked for stays put. */
  (function () {
    if (!langLinks.length || store('guideOfferOff') === '1') return;
    var current = (root.lang || 'en').toLowerCase();
    var saved = store('guideLang');
    var wanted = saved ? [saved] : Array.prototype.slice.call(navigator.languages || [navigator.language || '']);
    for (var i = 0; i < wanted.length; i++) {
      var w = String(wanted[i]).toLowerCase(), b = w.split('-')[0];
      if (w === current || b === current.split('-')[0]) return;
      for (var j = 0; j < langLinks.length; j++) {
        var a = langLinks[j];
        if (a.hasAttribute('data-fb') || !a.getAttribute('data-offer')) continue;
        var h = a.getAttribute('hreflang').toLowerCase();
        if (h !== w && h.split('-')[0] !== b) continue;
        var bar = el('div', 'offer');
        bar.setAttribute('role', 'region');
        bar.setAttribute('lang', h);
        bar.setAttribute('dir', a.getAttribute('data-dir') || 'ltr'); /* the offer is in its own language, so it takes that language's direction */
        bar.setAttribute('aria-label', a.getAttribute('data-offer'));
        var go = el('a', 'btn', a.getAttribute('data-offer'));
        go.href = a.href;
        var x = el('button', 'quiet-btn', a.getAttribute('data-dismiss') || '×');
        x.type = 'button';
        x.addEventListener('click', function () { store('guideOfferOff', '1'); bar.remove(); });
        bar.appendChild(go); bar.appendChild(x);
        var header = doc.querySelector('header.top');
        header.parentNode.insertBefore(bar, header.nextSibling);
        return;
      }
    }
  })();

  /* 404 page: one file serves every address, so it takes the words of the language folder the address is in. */
  (function () {
    var data = doc.getElementById('nf-words');
    if (!data) return;
    try {
      var base = new URL(doc.body.getAttribute('data-root')), all = JSON.parse(data.textContent);
      var lang = location.pathname.slice(base.pathname.length).split('/')[0], w = all[lang];
      if (location.origin !== base.origin || !w) return;
      root.lang = lang; root.dir = w.d; doc.title = w.t;
      doc.querySelectorAll('[data-nf]').forEach(function (n) {
        n.textContent = w[n.getAttribute('data-nf')];
        if (n.href) n.href = base.href + lang + '/#apps';
      });
    } catch (e) {}
  })();

  /* Contents list: collapsed on phones, open beside the guide on wide screens; marks the section being read. */
  (function () {
    var d = doc.querySelector('.toc details');
    if (!d) return;
    var m = window.matchMedia('(max-width:1099px)');
    function sync() { d.open = !m.matches; }
    sync();
    if (m.addEventListener) m.addEventListener('change', sync);
    d.addEventListener('click', function (e) { if (m.matches && e.target.closest('a')) d.open = false; });
    var links = {};
    d.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var hs = Array.prototype.slice.call(doc.querySelectorAll('.guide h2[id]'));
    if (!hs.length) return;
    /* The section being read is the last heading above a line under the sticky header, so scrolling up marks it too. */
    var cur, queued = false;
    function mark() {
      queued = false;
      var line = 100, at = null;
      for (var i = 0; i < hs.length && hs[i].getBoundingClientRect().top <= line; i++) at = hs[i];
      var a = at ? links[at.id] : null;
      if (a === cur) return;
      if (cur) cur.removeAttribute('aria-current');
      cur = a;
      if (cur) cur.setAttribute('aria-current', 'location');
    }
    window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  })();

  /* Picture zoom: a guide picture opens large in a dialog. */
  (function () {
    var imgs = doc.querySelectorAll('.guide figure img');
    if (!imgs.length || typeof HTMLDialogElement === 'undefined') return;
    var closeText = doc.body.getAttribute('data-close') || 'Close';
    var dlg = el('dialog', 'zoom-dialog');
    dlg.setAttribute('aria-label', closeText);
    var big = el('img');
    var close = el('button', 'quiet-btn', closeText);
    close.type = 'button';
    close.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.appendChild(big); dlg.appendChild(close);
    doc.body.appendChild(dlg);
    var opener;
    dlg.addEventListener('close', function () { if (opener) opener.focus(); });
    imgs.forEach(function (img) {
      var b = el('button', 'zoom');
      b.type = 'button';
      b.setAttribute('aria-label', img.alt);
      var pic = img.parentNode.tagName === 'PICTURE' ? img.parentNode : img; /* keep the WebP <source> with its img */
      pic.parentNode.insertBefore(b, pic);
      b.appendChild(pic);
      b.addEventListener('click', function () { opener = b; big.src = img.currentSrc || img.src; big.alt = img.alt; if (img.alt) dlg.setAttribute('aria-label', img.alt); dlg.showModal(); });
    });
  })();

  /* Search: a button in the header opens a dialog; the language's search.json is read on first use. */
  (function () {
    var btn = doc.querySelector('.search-btn');
    if (!btn || typeof HTMLDialogElement === 'undefined') return;
    btn.hidden = false;
    var dlg = el('dialog', 'search-dialog');
    dlg.setAttribute('aria-label', btn.getAttribute('data-label'));
    var form = el('div', 'search-box');
    var input = el('input');
    input.type = 'search';
    input.setAttribute('aria-label', btn.getAttribute('data-label'));
    input.placeholder = btn.getAttribute('data-label');
    input.autocomplete = 'off';
    var close = el('button', 'quiet-btn', doc.body.getAttribute('data-close') || 'Close');
    close.type = 'button';
    close.addEventListener('click', function () { dlg.close(); });
    var status = el('p', 'search-status');
    status.setAttribute('role', 'status');
    var list = el('ul', 'search-results');
    form.appendChild(input); form.appendChild(close);
    dlg.appendChild(form); dlg.appendChild(status); dlg.appendChild(list);
    doc.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    /* A search field clears itself on Escape first; one press should close the dialog. */
    dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); dlg.close(); } });
    var index = null, loading = null;
    function load() {
      /* A failed read is tried again on the next key press instead of reporting "no results". */
      if (!loading) loading = fetch(btn.getAttribute('data-index')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) { index = j; }).catch(function () { loading = null; });
      return loading;
    }
    /* Lower case without accents, so "cafe" finds "café". */
    var norm = function (s) { s = String(s).toLowerCase(); return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; };
    function run() {
      var q = norm(input.value).split(/\s+/).filter(Boolean);
      list.textContent = '';
      status.textContent = '';
      if (!q.length) return;
      if (!index) { load().then(function () { if (index) run(); }); return; }
      /* Each search word scores by where it lands: a whole word of the entry's own title (a section title, or the guide's
         title) 3, the start of a word 2, inside a word 1, only in the guide's name or tagline 0.5. A section that matches
         only through its guide's name is left out: the guide's own entry already stands for it. */
      var words = function (s) { return norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean); };
      var hits = [];
      index.forEach(function (it, at) {
        var own = norm(it.s || it.t), ownWords = words(own), rest = norm(it.s ? it.t : (it.d || ''));
        var score = 0, inOwn = false;
        for (var i = 0; i < q.length; i++) {
          var w = q[i], s = 0;
          if (ownWords.indexOf(w) !== -1) s = 3;
          else if (ownWords.some(function (x) { return x.indexOf(w) === 0; })) s = 2;
          else if (own.indexOf(w) !== -1) s = 1;
          if (s) inOwn = true;
          else if (rest.indexOf(w) !== -1) s = 0.5;
          else return;
          score += s;
        }
        if (it.s && !inOwn) return;
        hits.push({ it: it, score: score, at: at });
      });
      hits = hits.sort(function (a, b) { return b.score - a.score || a.at - b.at; }).slice(0, 20).map(function (h) { return h.it; });
      if (!hits.length) { status.textContent = btn.getAttribute('data-empty'); return; }
      hits.forEach(function (it) {
        var li = el('li'), a = el('a');
        a.href = btn.getAttribute('data-root') + it.u;
        var name = el('strong', '', it.s ? it.s : it.t);
        a.appendChild(name);
        if (it.s) a.appendChild(el('span', 'where', it.t));
        else if (it.d) a.appendChild(el('span', 'where', it.d));
        li.appendChild(a); list.appendChild(li);
      });
    }
    input.addEventListener('input', run);
    /* Enter opens the first result; arrow keys move between the field and the results. */
    dlg.addEventListener('keydown', function (e) {
      var links = list.querySelectorAll('a');
      if (!links.length) return;
      var i = Array.prototype.indexOf.call(links, doc.activeElement);
      if (e.key === 'Enter' && e.target === input) { e.preventDefault(); links[0].click(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(i + 1, links.length - 1)].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0) input.focus(); else links[i - 1].focus(); }
    });
    btn.addEventListener('click', function () { dlg.showModal(); input.focus(); load().then(run); });
  })();
})();
