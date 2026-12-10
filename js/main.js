(function () {
  var SITE = 'https://dmresidence.com';
  var EN = document.documentElement.lang === 'en';   // pages du dossier /en/
  var R = EN ? '../' : '';                            // préfixe vers la racine du site
  /* ===== Configuration : à modifier ici ===== */
  var C = {
    wa: '2290166998479',
    tel: ['0166998479', '0197400437', '0144294978'],
    social: [ // [icône Font Awesome, nom, lien] : ajouter Facebook, Instagram, YouTube quand les liens existent
      ['facebook-f', 'Facebook', 'https://www.facebook.com/profile.php?id=61597190193228'],
      ['tiktok', 'TikTok', 'https://vm.tiktok.com/ZS95xecaxksc6-RogQH/'],
      ['whatsapp', 'WhatsApp', 'https://wa.me/2290166998479']
    ]
  };
  /* ===== Textes de l'interface ===== */
  var T = EN ? {
    nav: ['Rooms', 'Bar & restaurant', 'Party hall', 'Gallery', 'Location', 'FAQ', 'Contact'],
    contact: 'Contact us', menu: 'Open menu', home: 'DM Résidence Hôtelière, home', logo: 'DM Résidence Hôtelière logo',
    slogan: 'Your peaceful stay, our priority', help: 'Need help?', directions: 'Directions', photos: 'Photos', navT: 'Navigation',
    copy: '© 2026 DM Résidence Hôtelière, Mènontin, Cotonou. All rights reserved.', waLabel: 'Message us on WhatsApp',
    hello: 'Hello, I would like some information.', price: 'Ask for the price', details: 'View room details',
    ask: function (n) { return 'Hello, what is the price of: ' + n + '?'; }, in: ' in Cotonou – DM Résidence Hôtelière',
    prevR: 'Previous rooms', nextR: 'Next rooms', prevP: 'Previous photo', nextP: 'Next photo',
    photoN: function (l, i) { return l + ', photo ' + i + ' – DM Résidence Hôtelière Cotonou'; },
    more: 'Read more', less: 'Read less', other: 'FR', otherName: 'Français', thisName: 'English',
    bed: '3 or 2-person bed', AIR: { vent: 'Fan-cooled', clim: 'Air-conditioned', both: 'Fan and air conditioning' },
    salon: 'Living room and kitchen', bath: 'Bathroom', tv: 'TV', fridge: 'Fridge',
    g: { bed: 'Bedding', bedFull: 'Comfortable 3-person or 2-person bed', comfort: 'Comfort', fan: 'Fan', ac: 'Air conditioning',
         bath: 'Bathroom', bathIn: 'Bathroom in the room', media: 'Media', tv: 'TV', kit: 'Kitchen and living room', living: 'Living room', kitchen: 'Kitchen',
         fridge: 'Fridge', stay: 'Stay', hour: 'By the hour or by the night, subject to availability', onReq: 'Price on request' },
    title: function (n) { return n + ' in Cotonou | DM Résidence Hôtelière'; },
    desc: function (n, f) { return n + ' in Cotonou (Mènontin): ' + f + '. Stay by the hour or by the night, price on request via WhatsApp.'; }
  } : {
    nav: ['Logements', 'Bar-restaurant', 'Salle de fête', 'Galerie', 'Localisation', 'Questions fréquentes', 'Contact'],
    contact: 'Nous contacter', menu: 'Ouvrir le menu', home: 'DM Résidence Hôtelière, accueil', logo: 'Logo DM Résidence Hôtelière',
    slogan: 'Votre paisible séjour, notre priorité', help: 'Besoin d’aide ?', directions: 'Itinéraire', photos: 'Photos', navT: 'Navigation',
    copy: '© 2026 DM Résidence Hôtelière, Mènontin, Cotonou. Tous droits réservés.', waLabel: 'Écrire sur WhatsApp',
    hello: 'Bonjour, je souhaite des informations.', price: 'Demander le prix', details: 'Voir les détails de la chambre',
    ask: function (n) { return 'Bonjour, quel est le tarif de : ' + n + ' ?'; }, in: ' à Cotonou – DM Résidence Hôtelière',
    prevR: 'Logements précédents', nextR: 'Logements suivants', prevP: 'Photo précédente', nextP: 'Photo suivante',
    photoN: function (l, i) { return l + ', photo ' + i + ' – DM Résidence Hôtelière Cotonou'; },
    more: 'Voir plus', less: 'Voir moins', other: 'EN', otherName: 'English', thisName: 'Français',
    bed: 'Lit 3 ou 2 places', AIR: { vent: 'Ventilé', clim: 'Climatisé', both: 'Ventilé et climatisé' },
    salon: 'Salon et cuisine', bath: 'Salle de bain', tv: 'Télévision', fridge: 'Réfrigérateur',
    g: { bed: 'Literie', bedFull: 'Lit 3 places ou 2 places bien confortable', comfort: 'Confort', fan: 'Ventilation', ac: 'Climatisation',
         bath: 'Salle de bain', bathIn: 'Salle de bain dans le logement', media: 'Médias', tv: 'Télévision', kit: 'Cuisine et salon', living: 'Salon', kitchen: 'Cuisine',
         fridge: 'Réfrigérateur', stay: 'Séjour', hour: 'À l’heure ou à la nuit, selon disponibilité', onReq: 'Tarif sur demande' },
    title: function (n) { return n + ' à Cotonou | DM Résidence Hôtelière'; },
    desc: function (n, f) { return n + ' à Cotonou (Mènontin) : ' + f + '. Séjour à l’heure ou à la nuit, prix sur demande via WhatsApp.'; }
  };
  var A = ['logements', 'bar', 'fetes', 'galerie', 'localisation', 'faq', 'contact'];
  var wa = function (t) { return 'https://wa.me/' + C.wa + (t ? '?text=' + encodeURIComponent(t) : ''); };
  var fmt = function (n) { return '+229 ' + n.replace(/(\d{2})(?=\d)/g, '$1 '); };
  var el = function (t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  var $ = function (id) { return document.getElementById(id); };
  var links = function () { return A.map(function (a, i) { return '<a href="index.html#' + a + '">' + T.nav[i] + '</a>'; }).join(''); };
  var img = function (src, alt, cls, eager) {
    var i = el('img', cls || 'pic'); i.src = encodeURI(src); i.alt = alt; i.decoding = 'async';
    if (!eager) i.loading = 'lazy';
    return i;
  };
  var ld = function (o) { var s = el('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); };
  var page = location.pathname.split('/').pop() || 'index.html';
  var other = (EN ? '../' : 'en/') + page + location.search;   // même page dans l’autre langue

  /* ===== Header et footer communs ===== */
  document.body.insertAdjacentHTML('afterbegin',
    '<header class="hd" id="hd"><div class="hd-l"><button class="burger" id="burger" type="button" aria-label="' + T.menu + '" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button><span class="hd-name">DM Résidence Hôtelière</span></div>' +
    '<a class="logo" href="index.html" aria-label="' + T.home + '"><span class="logo-name">DM Résidence Hôtelière</span><img src="' + R + 'assets/images/logo.png" alt="' + T.logo + '" width="120" height="60"></a>' +
    '<div class="hd-r"><a class="lang" href="' + other + '" hreflang="' + T.other.toLowerCase() + '">' + T.other + '</a><a class="btn btn-o" href="' + wa(T.hello) + '" target="_blank" rel="noopener">' + T.contact + '</a></div>' +
    '<nav class="menu" id="menu" aria-label="Menu">' + links() + '</nav></header>');
  document.body.insertAdjacentHTML('beforeend',
    '<footer class="ft"><div class="wrap"><img src="' + R + 'assets/images/logo.png" alt="DM Résidence Hôtelière" width="120" height="60"><p class="slogan">' + T.slogan + '</p>' +
    '<div class="soc">' + C.social.map(function (s) { return '<a href="' + s[2] + '" target="_blank" rel="noopener" aria-label="' + s[1] + '"><i class="fa-brands fa-' + s[0] + '"></i></a>'; }).join('') + '</div>' +
    '<div class="ft-cols"><div><h3>' + T.help + '</h3><a href="index.html#contact">' + T.contact + '</a><a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp</a><a href="index.html#localisation">' + T.directions + '</a><a href="photos.html">' + T.photos + '</a></div>' +
    '<div><h3>' + T.navT + '</h3>' + links() + '</div>' +
    '<div><h3>Contact</h3>' + C.tel.map(function (n) { return '<a href="tel:+229' + n + '">' + fmt(n) + '</a>'; }).join('') + '<a href="' + other + '">' + T.otherName + '</a></div></div>' +
    '<p class="copy">' + T.copy + '</p></div></footer>' +
    '<a class="wa" href="' + wa() + '" target="_blank" rel="noopener" aria-label="' + T.waLabel + '"><i class="fa-brands fa-whatsapp"></i></a>');

  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa); });
  document.querySelectorAll('[data-tel]').forEach(function (a) { a.href = 'tel:+229' + C.tel[0]; if (!a.textContent.trim()) a.textContent = fmt(C.tel[0]); });
  var ct = $('contacts');
  if (ct) C.tel.forEach(function (n) { ct.appendChild(el('a', 'btn btn-l', fmt(n))).href = 'tel:+229' + n; });

  /* ===== Intro : "Voir plus" ===== */
  var ib = $('intro-btn'), im = $('intro-more');
  if (ib) {
    ib.textContent = T.more;
    ib.onclick = function () { var o = im.hidden; im.hidden = !o; ib.setAttribute('aria-expanded', o); ib.textContent = o ? T.less : T.more; };
  }

  /* ===== Données logements ===== */
  var path = function (r) { return r.images.map(function (f) { return R + 'assets/images/' + f; }); };
  var tx = function (r) { return EN ? r.en : r; };
  var feats = function (r) { return [T.bed, T.AIR[r.air], r.salon ? T.salon : null, T.bath, r.tv ? T.tv : null, r.fridge ? T.fridge : null].filter(Boolean); };

  /* ===== Accueil : cartes des logements ===== */
  var box = $('rooms');
  if (box) ROOMS.forEach(function (r) {
    var u = 'chambre.html?id=' + r.id, c = el('article', 'card'), a = el('a', 'card-img'), n = tx(r).name;
    a.href = u; a.setAttribute('aria-label', n);
    a.appendChild(img(path(r)[0], n + T.in));
    c.appendChild(a);
    c.appendChild(el('h3', '', n));
    c.appendChild(el('p', 'feat', feats(r).join(' • ')));
    var b = el('a', 'btn btn-o', T.price);
    b.href = wa(T.ask(n)); b.target = '_blank'; b.rel = 'noopener';
    c.appendChild(b);
    var d = el('a', 'link', T.details); d.href = u;
    c.appendChild(d);
    box.appendChild(c);
  });

  /* ===== Galerie : accueil (6 photos) et photos.html (toutes) ===== */
  var pa = function (p) { return EN ? p.en : p.alt; };
  var g = $('gal'), ga = $('gal-all');
  if (g) PHOTOS.slice(0, 6).forEach(function (p) { g.appendChild(img(R + 'assets/images/' + p.f, pa(p))); });
  if (ga) {
    var lb = el('dialog', 'lb'), li = el('img');
    lb.appendChild(li); document.body.appendChild(lb);
    lb.onclick = function () { lb.close(); };
    PHOTOS.forEach(function (p) {
      var i = img(R + 'assets/images/' + p.f, pa(p));
      i.onclick = function () { li.src = i.src; li.alt = pa(p); lb.showModal(); };
      ga.appendChild(i);
    });
  }

  /* ===== Slider de la page détail (boutons seulement si 2 photos ou plus) ===== */
  function slider(imgs, label) {
    var w = el('div', 'sl'), t = el('div', 'sl-t');
    imgs.forEach(function (s, i) { t.appendChild(img(s, T.photoN(label, i + 1), 'pic sl-i', i === 0)); });
    w.appendChild(t);
    if (imgs.length > 1) ['prev', 'next'].forEach(function (k, j) {
      var b = el('button', 'sl-b ' + k, j ? '›' : '‹');
      b.type = 'button'; b.setAttribute('aria-label', j ? T.nextP : T.prevP);
      b.onclick = function () { t.scrollBy({ left: (j ? 1 : -1) * t.clientWidth, behavior: 'smooth' }); };
      w.appendChild(b);
    });
    return w;
  }

  /* ===== Page détail + SEO dynamique ===== */
  if ($('r-name')) {
    var id = new URLSearchParams(location.search).get('id');
    var r = ROOMS.filter(function (x) { return x.id === id; })[0];
    if (!r) { location.replace('index.html#logements'); return; }
    var X = tx(r), imgs = path(r), url = SITE + (EN ? '/en' : '') + '/chambre.html?id=' + r.id;
    var title = T.title(X.name), desc = T.desc(X.name, feats(r).join(', ').toLowerCase());
    document.title = title;
    $('m-d').content = desc; $('m-ot').content = title; $('m-od').content = desc;
    $('m-ou').content = url; $('m-c').href = url; $('m-oi').content = SITE + '/' + imgs[0].replace(R, '');
    [['fr', SITE + '/chambre.html?id=' + r.id], ['en', SITE + '/en/chambre.html?id=' + r.id], ['x-default', SITE + '/chambre.html?id=' + r.id]].forEach(function (h) {
      var l = el('link'); l.rel = 'alternate'; l.hreflang = h[0]; l.href = h[1]; document.head.appendChild(l);
    });
    var hb = img(imgs[0], X.name + T.in, 'hero-bg', true); hb.fetchPriority = 'high'; $('top').prepend(hb);
    $('r-name').textContent = X.name;
    $('r-tag').textContent = X.tagline;
    $('r-desc').textContent = X.desc;
    $('r-feat').textContent = feats(r).join(' • ');
    $('r-wa').href = $('r-wa2').href = wa(T.ask(X.name));
    $('r-photos').appendChild(slider(imgs, X.name));
    var G = T.g, gr = [[G.bed, [G.bedFull]],
              [G.comfort, r.air === 'both' ? [G.fan, G.ac] : [r.air === 'clim' ? G.ac : G.fan]],
              [G.bath, [G.bathIn]]];
    if (r.tv) gr.push([G.media, [G.tv]]);
    var kit = [r.salon ? G.living : null, r.salon ? G.kitchen : null, r.fridge ? G.fridge : null].filter(Boolean);
    if (kit.length) gr.push([G.kit, kit]);
    gr.push([G.stay, [G.hour, G.onReq]]);
    $('r-svc').innerHTML = gr.map(function (x) {
      return '<div><h3>' + x[0] + '</h3><ul>' + x[1].map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    ld({ '@context': 'https://schema.org', '@type': 'HotelRoom', name: X.name, description: X.desc, url: url,
      image: imgs.map(function (s) { return SITE + '/' + s.replace(R, ''); }),
      amenityFeature: [].concat.apply([], gr.slice(0, -1).map(function (x) { return x[1]; })).map(function (n) { return { '@type': 'LocationFeatureSpecification', name: n, value: true }; }),
      containedInPlace: { '@type': 'Hotel', name: 'DM Résidence Hôtelière', url: SITE + '/',
        address: { '@type': 'PostalAddress', streetAddress: 'Quartier Mènontin, derrière l’hôpital de Mènontin', addressLocality: 'Cotonou', addressCountry: 'BJ' } } });
  }

  /* ===== Accueil : données structurées FAQ (générées depuis la section FAQ) ===== */
  var fq = document.querySelectorAll('#faq details');
  if (fq.length) ld({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: EN ? 'en' : 'fr',
    mainEntity: [].map.call(fq, function (d) {
      return { '@type': 'Question', name: d.querySelector('summary').textContent, acceptedAnswer: { '@type': 'Answer', text: d.querySelector('p').textContent } };
    }) });

  /* ===== Header : états, menu burger, barre de sections ===== */
  var hd = $('hd'), sub = $('sub'), hero = $('top'), burger = $('burger'), last = 0, tick = false;
  var shut = function () { hd.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', function () { burger.setAttribute('aria-expanded', hd.classList.toggle('open')); });
  $('menu').addEventListener('click', function (e) { if (e.target.tagName === 'A') shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });

  function update() {
    var y = window.scrollY, solid = y > hero.offsetHeight - hd.offsetHeight;
    hd.classList.toggle('solid', solid);
    if (sub) sub.classList.toggle('show', solid && y < last);
    last = y; tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  if (sub) {
    var sl = sub.querySelectorAll('a');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        sl.forEach(function (l) {
          var on = l.getAttribute('href') === '#' + e.target.id;
          l.classList.toggle('on', on);
          if (on) l.scrollIntoView({ inline: 'center', block: 'nearest' });
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('[data-sec]').forEach(function (s) { io.observe(s); });
  }
})();