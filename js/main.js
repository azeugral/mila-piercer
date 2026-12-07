(function () {
  var NUM = '5519982014669';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var brl = function (v) { return 'R$ ' + Number(v).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var wa = function (t) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t); };

  /* ---------- entrada ao rolar ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function revela(els) { els.forEach(function (r) { io ? io.observe(r) : r.classList.add('vis'); }); }
  revela($$('.rev'));

  /* ---------- perfurações ---------- */
  var OBRAS = [["o01","orelha","Projeto de orelha: hélix, conch, daith e lóbulos"],["o02","nariz","Aba nasal com ponto de luz"],["o03","umbigo","Floating com joia de 10 pétalas"],["o04","micro","Surface facial em titânio"],["o05","orelha","Trágus + hélix, projeto em andamento"],["o06","nariz","Septo com segmento Chuva"],["o07","umbigo","Umbigo invertido em composição"],["o08","micro","Microdermal no tórax"],["o09","orelha","Orelha da Ana, feita e atualizada"],["o10","nariz","D-ring cravejada no gold"],["o11","umbigo","Umbigo com borboleta pendurada"],["o12","micro","Microdermal com topo de flor, 5 anos depois"],["o13","orelha","Trágus com coração liso em ouro 18K"],["o14","nariz","Aba nasal delicada"],["o15","umbigo","Floating navel"],["o16","micro","Surface na maçã do rosto"],["o17","orelha","Uma orelha, infinitas possibilidades"],["o18","nariz","Argola clicker D 3 face slim"],["o19","umbigo","Umbigo clássico no gold"],["o20","micro","Surface no tórax"],["o21","orelha","Australianos + composição completa"],["o22","nariz","Septo com argola segmentada"],["o23","umbigo","Umbigo da Rawani"],["o24","micro","Microdermal na maçã do rosto"],["o25","orelha","Orelha da Ju, projeto completo"],["o26","nariz","D-ring cravejada, a queridinha"],["o27","orelha","Quatro pétalas em titânio"],["o28","nariz","Vertical labret + septo"],["o29","micro","Microdermal no tórax"],["o30","orelha","Hélix + daith cravejados"],["o31","nariz","Aba nasal com argola cravejada"],["o32","orelha","Hélix com labret de borboleta"],["o33","nariz","Aba nasal com D-ring cravejada"],["o34","orelha","Triplo mid hélix (australianos)"],["o35","orelha","Midi-hélix e hélix dourados"],["o36","orelha","Mix de brilho em titânio"],["o37","orelha","Hélix, conch e lóbulos"],["o38","orelha","Conch rim + hélix"],["o39","orelha","Hélix e atualização de conch"],["o40","orelha","Composição delicada"]];
  var grade = $('[data-grade]'), mais = $('[data-mais]'), filtro = 'todas', limite = 24, lista = [];
  function pinta() {
    lista = OBRAS.filter(function (o) { return filtro === 'todas' || o[1] === filtro; });
    grade.innerHTML = '';
    lista.forEach(function (o, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'peca rev'; if (i >= limite) b.hidden = true;
      b.innerHTML = '<img src="img/obra/' + o[0] + '.webp" alt="' + o[2] + '" width="640" height="800" draggable="false">';
      b.addEventListener('click', function () { abreLb(i); });
      grade.appendChild(b);
    });
    mais.parentNode.hidden = lista.length <= limite;
    revela($$('.peca', grade));
  }
  $$('#perfuracoes .filtros button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#perfuracoes .filtros button').forEach(function (x) { x.classList.toggle('on', x === b); });
      filtro = b.getAttribute('data-f'); limite = 24; pinta();
    });
  });
  mais.addEventListener('click', function () { limite = 999; $$('.peca', grade).forEach(function (p) { p.hidden = false; }); mais.parentNode.hidden = true; });
  pinta();

  /* lightbox */
  var lb = $('[data-lb]'), lbImg = $('[data-lb-img]'), lbCap = $('[data-lb-cap]'), atual = 0;
  function mostra(i) { atual = (i + lista.length) % lista.length; var o = lista[atual]; lbImg.src = 'img/obra/' + o[0] + 'g.webp'; lbImg.alt = o[2]; lbCap.textContent = o[2]; }
  function abreLb(i) { mostra(i); lb.hidden = false; document.body.classList.add('trava'); }
  function fechaLb() { lb.hidden = true; document.body.classList.remove('trava'); }
  $('[data-lb-x]').addEventListener('click', fechaLb);
  $('[data-lb-p]').addEventListener('click', function () { mostra(atual - 1); });
  $('[data-lb-n]').addEventListener('click', function () { mostra(atual + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) fechaLb(); });
  $('[data-lb-q]').addEventListener('click', function () {
    var o = lista[atual]; fechaLb();
    var mapa = { orelha: 'Orelha', nariz: 'Nariz', umbigo: 'Umbigo', micro: 'Microdermal ou surface' };
    $$('input[name=local]').forEach(function (i) { i.checked = i.value === mapa[o[1]]; });
    $('#form textarea').value = 'Quero algo como: ' + o[2];
    $('#agendar').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- loja (Nuvemshop) ---------- */
  var NS = window.NUVEMSHOP, vit = $('[data-vitrine]'), cats = $('[data-cats]'), cat = 'todas', furo = '', todas = false, vmais = $('[data-vmais]');
  var parc = +NS.store.installments || 1;
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* joia sem foto ou sem variação não entra no site */
  NS.products = (NS.products || []).filter(function (p) { return p.images && p.images.length && p.images[0].src && p.variants && p.variants.length; });
  NS.categories = (NS.categories || []).filter(function (c) { return NS.products.some(function (p) { return p.categories.indexOf(c.id) > -1; }); });
  function estoque(p) { return p.variants.reduce(function (s, v) { return s + (+v.stock || 0); }, 0); }
  function menor(p) { return Math.min.apply(null, p.variants.map(function (v) { return +v.price; })); }
  function catNome(p) { var c = NS.categories.filter(function (c) { return p.categories.indexOf(c.id) > -1; })[0]; return c ? c.name.pt : ''; }
  function vNome(v) { return v.values.map(function (x) { return x.pt; }).join(' · '); }
  function parcela(v) { return parc > 1 ? parc + 'x de ' + brl(v / parc) + ' sem juros' : 'no Pix ou cartão'; }
  /* furos: vêm das tags "furo:<local>" da Nuvemshop (campo local), ex. "Hélix, flat ou conch" */
  var ORD_F = ['lóbulo', 'hélix', 'flat', 'trágus', 'conch', 'daith', 'rook', 'aba nasal', 'septo', 'umbigo', 'microdermal'];
  function furos(p) { return (p.local || '').split(/,\s*|\s+ou\s+/).map(function (f) { return f.trim().toLowerCase(); }).filter(Boolean); }
  var FUROS = [];
  NS.products.forEach(function (p) { furos(p).forEach(function (f) { if (FUROS.indexOf(f) < 0) FUROS.push(f); }); });
  FUROS.sort(function (a, b) { var x = ORD_F.indexOf(a), y = ORD_F.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) || a.localeCompare(b); });
  [{ id: 'todas', name: { pt: 'Todas' } }].concat(NS.categories).forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = c.name.pt; if (c.id === 'todas') b.className = 'on';
    b.addEventListener('click', function () { $$('button', cats).forEach(function (x) { x.classList.toggle('on', x === b); }); cat = c.id; todas = false; vitrine(); });
    cats.appendChild(b);
  });
  var fBox = $('[data-furos]');
  if (FUROS.length > 1) {
    fBox.hidden = false;
    [''].concat(FUROS).forEach(function (f) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = f ? f.charAt(0).toUpperCase() + f.slice(1) : 'Todos'; if (!f) b.className = 'on';
      b.addEventListener('click', function () { $$('button', fBox).forEach(function (x) { x.classList.toggle('on', x === b); }); furo = f; todas = false; vitrine(); });
      fBox.appendChild(b);
    });
  }
  function vitrine() {
    vit.innerHTML = '';
    var ps = NS.products.filter(function (p) { return (cat === 'todas' || p.categories.indexOf(cat) > -1) && (!furo || furos(p).indexOf(furo) > -1); });
    ps = ps.filter(function (p) { return estoque(p); }).concat(ps.filter(function (p) { return !estoque(p); })); // esgotadas no fim
    var lim = innerWidth >= 1400 ? 10 : 8;
    vmais.parentNode.hidden = todas || ps.length <= lim;
    vmais.textContent = 'Ver todas as ' + ps.length + ' joias';
    $('[data-vazio]').hidden = ps.length > 0;
    ps.forEach(function (p, i) {
      if (!todas && i >= lim) return;
      var est = estoque(p), v = menor(p), varios = p.variants.length > 1 && p.variants.some(function (x) { return +x.price !== v; });
      var a = document.createElement('button'); a.type = 'button'; a.className = 'prod rev' + (est ? '' : ' esgotado');
      var selo = !est ? '<span class="selo">Sem estoque</span>' : (est <= 2 ? '<span class="selo selo-l">Últimas unidades</span>' : '');
      a.innerHTML = '<span class="prod-f"><img src="' + esc(p.images[0].src) + '" alt="' + esc(p.name.pt) + '" width="640" height="800" loading="lazy" draggable="false">' + selo + '</span>' +
        (p.local ? '<span class="prod-l">' + esc(p.local) + '</span>' : '') +
        '<span class="prod-n">' + esc(p.name.pt) + '</span>' +
        '<span class="prod-p">' + (varios ? 'a partir de ' : '') + brl(v) + '</span>' +
        '<span class="prod-x">' + parcela(v) + '</span>';
      a.addEventListener('click', function () { abreProd(p); });
      vit.appendChild(a);
    });
    revela($$('.prod', vit));
  }
  vmais.addEventListener('click', function () { todas = true; vitrine(); });
  vitrine();

  /* produto */
  var md = $('[data-prod]'), pv = null, pp = null;
  function abreProd(p) {
    pp = p;
    $('[data-p-img]').src = p.images[0].src; $('[data-p-img]').alt = p.name.pt;
    $('[data-p-nome]').textContent = p.name.pt;
    $('[data-p-cat]').textContent = p.local ? 'Para ' + p.local.charAt(0).toLowerCase() + p.local.slice(1) : catNome(p);
    $('[data-p-desc]').textContent = p.description.pt;
    var box = $('[data-p-var]'); box.innerHTML = '';
    var primeiro = p.variants.filter(function (v) { return v.stock > 0; })[0] || p.variants[0];
    if (p.variants.length > 1) p.variants.forEach(function (v) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = vNome(v); b.disabled = !v.stock;
      b.addEventListener('click', function () { escolhe(v); });
      box.appendChild(b); v._b = b;
    });
    escolhe(primeiro);
    md.hidden = false; document.body.classList.add('trava');
  }
  function escolhe(v) {
    pv = v;
    pp.variants.forEach(function (x) { if (x._b) x._b.classList.toggle('on', x === v); });
    $('[data-p-preco]').textContent = brl(v.price);
    $('[data-p-parc]').textContent = parc > 1 ? parcela(+v.price) + ' ou Pix' : 'No Pix ou cartão';
    var add = $('[data-add]'), av = $('[data-avise]'), est = $('[data-p-est]');
    add.href = pp.url ? pp.url.split('?')[0] + '?variant=' + v.id : (NS.store.url ? NS.store.url + '/produtos/' + pp.handle.pt + '/?variant=' + v.id : '#');
    if (!v.stock) {
      add.classList.add('off'); add.setAttribute('aria-disabled', 'true'); add.textContent = 'Sem estoque'; est.textContent = 'Esgotada no momento.';
      av.hidden = false; av.href = wa('Oi, Mila! Quero ser avisada quando a joia ' + pp.name.pt + ' voltar ao estoque.');
    } else {
      add.classList.remove('off'); add.removeAttribute('aria-disabled'); add.textContent = 'Comprar na loja'; av.hidden = true;
      est.textContent = /encomenda/i.test(vNome(v)) ? 'Sob encomenda: prazo confirmado no pedido.' : (v.stock === 1 ? 'Última unidade.' : v.stock <= 2 ? 'Últimas ' + v.stock + ' unidades.' : 'Pronta entrega.');
    }
  }
  $$('.modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m || e.target.hasAttribute('data-fecha')) { m.hidden = true; document.body.classList.remove('trava'); } });
  });

  /* comprar: abre a joia na loja da Nuvemshop (na prévia, sem loja ligada, mostra o aviso) */
  $('[data-add]').addEventListener('click', function (e) {
    if (this.classList.contains('off')) { e.preventDefault(); return; }
    if (pp.url || NS.store.url) return;
    e.preventDefault();
    $('[data-ck-nome]').textContent = pp.name.pt + (pp.variants.length > 1 ? ' (' + vNome(pv) + ')' : '');
    md.hidden = true; $('[data-ck]').hidden = false;
  });

  /* ---------- provador: monte o projeto tocando nos furos ---------- */
  (function () {
    var PV = $('[data-pv]'); if (!PV) return;
    var SPOTS = {
      orelha: [
        { id: 'helix', nome: 'Hélix', t: ['hélix'], x: 222, y: 40 },
        { id: 'mid', nome: 'Mid-hélix', t: ['mid-hélix', 'hélix'], x: 278, y: 112 },
        { id: 'fhelix', nome: 'Forward hélix', t: ['forward hélix', 'hélix'], x: 114, y: 112 },
        { id: 'flat', nome: 'Flat', t: ['flat'], x: 236, y: 104 },
        { id: 'rook', nome: 'Rook', t: ['rook'], x: 172, y: 140 },
        { id: 'daith', nome: 'Daith', t: ['daith'], x: 140, y: 198 },
        { id: 'conch', nome: 'Conch', t: ['conch'], x: 180, y: 240 },
        { id: 'tragus', nome: 'Trágus', t: ['trágus'], x: 122, y: 266 },
        { id: 'lob1', nome: 'Lóbulo 1', t: ['lóbulo'], x: 152, y: 378 },
        { id: 'lob2', nome: 'Lóbulo 2', t: ['lóbulo'], x: 178, y: 368 },
        { id: 'lob3', nome: 'Lóbulo 3', t: ['lóbulo'], x: 204, y: 356 }
      ],
      corpo: [
        { id: 'mam-e', nome: 'Mamilo esquerdo', t: ['mamilo'], x: 116, y: 166 },
        { id: 'mam-d', nome: 'Mamilo direito', t: ['mamilo'], x: 204, y: 166 },
        { id: 'umbigo', nome: 'Umbigo', t: ['umbigo'], x: 160, y: 286 }
      ]
    };
    var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var ouro = function (v) { return /dourad|ouro|gold|14k|18k|rose/i.test(v ? vNome(v) : ''); };
    var aro = function (p) { return /argola|clicker|segment|ring/i.test(p.name.pt) || /argola/i.test(catNome(p)); };
    var proj = {}, ordem = [], aba = 'orelha', atual = null, todasJ = false;
    var passo = $('[data-pv-passo]'), box = $('[data-pv-projeto]'), lista = $('[data-pv-lista]');
    var NSVG = 'http://www.w3.org/2000/svg';
    function el(n, a) { var e = document.createElementNS(NSVG, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
    function serve(s) { return NS.products.filter(function (p) { return furos(p).some(function (f) { return s.t.some(function (t) { return norm(t) === norm(f); }); }); })
      .sort(function (a, b) { return (estoque(b) ? 1 : 0) - (estoque(a) ? 1 : 0); }); }
    function achar(id) { var r = null; Object.keys(SPOTS).forEach(function (k) { SPOTS[k].forEach(function (s) { if (s.id === id) r = s; }); }); return r; }

    function desenha() {
      Object.keys(SPOTS).forEach(function (k) {
        var g = $('[data-pv-svg="' + k + '"] [data-pv-pontos]'); g.innerHTML = '';
        SPOTS[k].forEach(function (s) {
          var it = proj[s.id], pt = el('g', { 'class': 'pv-pt' + (atual === s ? ' on' : '') + (it ? ' tem' : ''), tabindex: 0, role: 'button', 'aria-label': s.nome + (it && it.p ? ': ' + it.p.name.pt : '') });
          pt.appendChild(el('circle', { 'class': 'pv-hit', cx: s.x, cy: s.y, r: 17 }));
          if (!it) pt.appendChild(el('circle', { 'class': 'pv-vazio', cx: s.x, cy: s.y, r: 6 }));
          else if (!it.p) { pt.appendChild(el('circle', { 'class': 'pv-ind', cx: s.x, cy: s.y, r: 6 })); }
          else {
            var cor = ouro(it.v) ? '#a97d34' : '#6f747c', luz = ouro(it.v) ? '#ecd093' : '#eef0f2';
            if (aro(it.p)) {
              pt.appendChild(el('circle', { cx: s.x, cy: s.y + 9, r: 11, fill: 'none', stroke: cor, 'stroke-width': 3.4 }));
              pt.appendChild(el('circle', { cx: s.x, cy: s.y + 9, r: 11, fill: 'none', stroke: luz, 'stroke-width': 1, 'stroke-dasharray': '3 5' }));
            } else if (/pendente|pingente/i.test(it.p.name.pt) || s.id === 'umbigo') {
              pt.appendChild(el('circle', { cx: s.x, cy: s.y - 8, r: 4.5, fill: luz, stroke: cor, 'stroke-width': 1.8 }));
              pt.appendChild(el('path', { d: 'M' + s.x + ' ' + (s.y - 3) + ' L' + s.x + ' ' + (s.y + 8), stroke: cor, 'stroke-width': 1.6 }));
              pt.appendChild(el('path', { d: 'M' + s.x + ' ' + (s.y + 8) + ' l-5 7 l5 9 l5 -9 z', fill: luz, stroke: cor, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }));
            } else if (/cluster|navete|trinity/i.test(it.p.name.pt)) {
              [[-8, 4], [0, -3], [8, 4]].forEach(function (d, i) { pt.appendChild(el('ellipse', { cx: s.x + d[0], cy: s.y + d[1], rx: 3.6, ry: 6, transform: 'rotate(' + (i - 1) * 32 + ' ' + (s.x + d[0]) + ' ' + (s.y + d[1]) + ')', fill: luz, stroke: cor, 'stroke-width': 1.6 })); });
            } else {
              pt.appendChild(el('circle', { cx: s.x, cy: s.y, r: 7.5, fill: luz, stroke: cor, 'stroke-width': 2.2 }));
              pt.appendChild(el('circle', { cx: s.x - 2, cy: s.y - 2, r: 2.2, fill: '#fff' }));
            }
          }
          if (atual === s) { var tx = el('text', { x: s.x > 230 ? s.x - 14 : s.x + 14, y: s.y - 12, 'text-anchor': s.x > 230 ? 'end' : 'start' }); tx.textContent = s.nome; pt.appendChild(tx); }
          pt.addEventListener('click', function () { escolhe(s); });
          pt.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolhe(s); } });
          g.appendChild(pt);
        });
      });
    }
    function poe(s, p, v) {
      if (!proj[s.id]) ordem.push(s.id);
      proj[s.id] = { p: p, v: v || (p ? p.variants.filter(function (x) { return x.stock > 0; })[0] || p.variants[0] : null) };
      tudo();
    }
    function tira(id) { delete proj[id]; ordem = ordem.filter(function (x) { return x !== id; }); tudo(); }
    function escolhe(s) { if (atual !== s) todasJ = false; atual = s; tudo(); if (innerWidth < 761) passo.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    function painel() {
      if (!atual) { passo.innerHTML = '<p class="pv-dica">Toque num dos pontos do desenho para escolher o furo.</p>'; return; }
      var js = serve(atual), it = proj[atual.id];
      var h = '<h3>' + esc(atual.nome) + '</h3><p class="pv-sub">' + (js.length ? (js.length === 1 ? '1 joia da loja serve aqui' : js.length + ' joias da loja servem aqui') : 'Ainda não tem joia para este furo na loja.') + '</p><div class="pv-joias">';
      var LIM = 6;
      js.forEach(function (p, i) {
        if (!todasJ && i >= LIM && !(it && it.p === p)) return;
        var est = estoque(p), on = it && it.p === p;
        h += '<button type="button" class="pv-j' + (on ? ' on' : '') + '" data-i="' + i + '"' + (est ? '' : ' disabled') + '><img src="' + esc(p.images[0].src) + '" alt="" width="120" height="150" loading="lazy"><span class="pv-jn">' + esc(p.name.pt) + '</span><span class="pv-jp">' + (est ? brl(menor(p)) : 'Sem estoque') + '</span></button>';
      });
      h += '</div>';
      if (!todasJ && js.length > LIM) h += '<button type="button" class="pv-vermais" data-vm>Ver as ' + js.length + ' joias para ' + esc(atual.nome.toLowerCase()) + '</button>';
      if (it && it.p && it.p.variants.length > 1) {
        h += '<div class="pv-var p-var">';
        it.p.variants.forEach(function (v, i) { h += '<button type="button" data-v="' + i + '"' + (v.stock ? '' : ' disabled') + (v === it.v ? ' class="on"' : '') + '>' + esc(vNome(v)) + '</button>'; });
        h += '</div>';
      }
      h += '<div class="pv-mais"><button type="button" class="pv-ind-b' + (it && !it.p ? ' on' : '') + '" data-ind>Quero indicação da Mila</button>' + (it ? '<button type="button" class="pv-tira" data-tira>Tirar deste furo</button>' : '') + '</div>';
      passo.innerHTML = h;
      $$('[data-i]', passo).forEach(function (b) { b.addEventListener('click', function () { poe(atual, js[+b.getAttribute('data-i')]); }); });
      $$('[data-v]', passo).forEach(function (b) { b.addEventListener('click', function () { poe(atual, it.p, it.p.variants[+b.getAttribute('data-v')]); }); });
      var vm = $('[data-vm]', passo); if (vm) vm.addEventListener('click', function () { todasJ = true; painel(); });
      $('[data-ind]', passo).addEventListener('click', function () { poe(atual, null); });
      var t = $('[data-tira]', passo); if (t) t.addEventListener('click', function () { tira(atual.id); });
    }
    function resumo() {
      box.hidden = !ordem.length; lista.innerHTML = '';
      var soma = 0;
      ordem.forEach(function (id) {
        var s = achar(id), it = proj[id], li = document.createElement('li');
        if (it.p) soma += +it.v.price;
        li.innerHTML = '<span class="pv-lf">' + esc(s.nome) + '</span><span class="pv-lj">' + (it.p ? esc(it.p.name.pt) + (it.p.variants.length > 1 ? ' <small>' + esc(vNome(it.v)) + '</small>' : '') : 'Indicação da Mila') + '</span>' +
          '<span class="pv-lp">' + (it.p ? brl(it.v.price) : '') + '</span>' +
          (it.p ? '<button type="button" class="pv-lv">Ver joia</button>' : '<span></span>') + '<button type="button" class="pv-lx" aria-label="Tirar ' + esc(s.nome) + '">×</button>';
        if (it.p) $('.pv-lv', li).addEventListener('click', function () { abreProd(it.p); });
        $('.pv-lx', li).addEventListener('click', function () { tira(id); });
        $('.pv-lf', li).addEventListener('click', function () { if (aba !== achaAba(id)) troca(achaAba(id)); escolhe(s); });
        lista.appendChild(li);
      });
      $('[data-pv-total]').textContent = soma ? 'Joias: ' + brl(soma) + (parc > 1 ? ' ou ' + parc + 'x de ' + brl(soma / parc) : '') : '';
    }
    function achaAba(id) { return SPOTS.orelha.some(function (s) { return s.id === id; }) ? 'orelha' : 'corpo'; }
    function tudo() { desenha(); painel(); resumo(); }
    function troca(a) {
      aba = a; atual = null;
      $$('[data-pv-aba]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-pv-aba') === a); });
      $$('[data-pv-svg]').forEach(function (s) { s.toggleAttribute('hidden', s.getAttribute('data-pv-svg') !== a); });
      tudo();
    }
    $$('[data-pv-aba]').forEach(function (b) { b.addEventListener('click', function () { troca(b.getAttribute('data-pv-aba')); }); });
    $('[data-pv-limpa]').addEventListener('click', function () { proj = {}; ordem = []; atual = null; tudo(); });
    $('[data-pv-enviar]').addEventListener('click', function () {
      var l = ['Olá, Mila! Montei um projeto no site:', ''], soma = 0;
      ordem.forEach(function (id) { var s = achar(id), it = proj[id]; if (it.p) soma += +it.v.price; l.push('• *' + s.nome + ':* ' + (it.p ? it.p.name.pt + (it.p.variants.length > 1 ? ' (' + vNome(it.v) + ')' : '') + ' · ' + brl(it.v.price) : 'quero indicação')); });
      if (soma) l.push('', '*Joias:* ' + brl(soma));
      var tp = $('input[name=pv-tipo]:checked'); if (tp) l.push('*Furos:* ' + tp.value);
      l.push('', '(projeto montado no site)');
      window.open(wa(l.join('\n')), '_blank');
    });
    tudo();
  })();

  /* ---------- hero: vitrine enxuta, joias passando rápido ---------- */
  var H = $('[data-h]'), hImg = $('[data-h-img]'), hImg2 = $('[data-h-img2]'), hPts = $('[data-h-pontos]');
  var DEST = (NS.featured || []).map(function (h) { return NS.products.filter(function (p) { return p.handle.pt === h; })[0]; }).filter(Boolean);
  if (!DEST.length) DEST = NS.products.filter(function (p) { return estoque(p); }).slice(0, 12);
  if (!DEST.length) DEST = NS.products.slice(0, 12);
  var hi = 0, hp = null, tAuto = null, CICLO = 2400, pausa = false;
  function hsrc(p) { var s = p.images[0] && p.images[0].src; return s && /^https?:/.test(s) ? s : 'img/loja/h/' + p.handle.pt + '.webp'; }
  $('[data-h-todas]').textContent = 'Ver todas as ' + NS.products.length + ' joias';
  DEST.forEach(function (p, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', p.name.pt);
    b.innerHTML = '<i></i>';
    b.addEventListener('click', function () { mostraH(i); });
    hPts.appendChild(b);
    var pre = new Image(); pre.src = hsrc(p);
  });
  function foto(src, alt) {
    if (!hImg.getAttribute('src')) { hImg.src = src; hImg.alt = alt; return; }
    hImg2.src = hImg.src; hImg2.classList.remove('sai'); void hImg2.offsetWidth;
    hImg.src = src; hImg.alt = alt; hImg2.classList.add('sai');
  }
  function mostraH(i) {
    hi = (i + DEST.length) % DEST.length; hp = DEST[hi];
    $$('button', hPts).forEach(function (b, j) { b.classList.toggle('on', j === hi); b.setAttribute('aria-selected', j === hi); });
    foto(hsrc(hp), hp.name.pt);
    $('[data-h-cat]').textContent = hp.local ? 'Para ' + hp.local.charAt(0).toLowerCase() + hp.local.slice(1) : catNome(hp);
    $('[data-h-nome]').textContent = hp.name.pt;
    var v = menor(hp), varios = hp.variants.some(function (x) { return +x.price !== v; });
    $('[data-h-preco]').textContent = (varios ? 'a partir de ' : '') + brl(v);
    $('[data-h-parc]').textContent = parc > 1 ? parcela(v) + ' ou Pix' : 'No Pix ou cartão';
    H.classList.remove('troca'); void H.offsetWidth; H.classList.add('troca');
    ciclo();
  }
  function ciclo() { clearTimeout(tAuto); if (DEST.length && !pausa) tAuto = setTimeout(function () { mostraH(hi + 1); }, CICLO); }
  $('[data-h-comprar]').addEventListener('click', function () { pausa = true; clearTimeout(tAuto); H.classList.add('pausa'); abreProd(hp); });
  $$('.modal').forEach(function (m) {
    new MutationObserver(function () { if (m.hidden && pausa && !H.matches(':hover')) { pausa = false; H.classList.remove('pausa'); ciclo(); } }).observe(m, { attributes: true, attributeFilter: ['hidden'] });
  });
  var foco = $('.h-foto', H), info = $('.h-info', H);
  [foco, info].forEach(function (el) {
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { pausa = true; clearTimeout(tAuto); H.classList.add('pausa'); } });
    el.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && $('[data-prod]').hidden) { pausa = false; H.classList.remove('pausa'); mostraH(hi); } });
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) clearTimeout(tAuto); else ciclo();
  }).observe(H);
  if (DEST.length) mostraH(0); else H.closest('.hero').classList.add('sem-joias');
  /* aviso de prévia só aparece com a cópia fixa (o Hub manda "atualizado") */
  $('.demo').hidden = !!NS.atualizado;
  requestAnimationFrame(function () { $('.hero').classList.add('on'); });

  addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lb.hidden) fechaLb();
    $$('.modal').forEach(function (m) { m.hidden = true; });
    document.body.classList.remove('trava');
  });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'ArrowLeft') mostra(atual - 1); if (e.key === 'ArrowRight') mostra(atual + 1);
  });

  /* ---------- formulário → WhatsApp ---------- */
  var form = $('#form'), nome = $('input[name=nome]', form), erro = $('.erro', form);
  nome.addEventListener('input', function () { if (nome.value.trim()) erro.hidden = true; });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var n = nome.value.trim();
    if (!n) { erro.hidden = false; nome.focus(); return; }
    var val = function (s) { var e = $(s, form); return e ? e.value.trim() : ''; };
    var l = ['Olá, Mila! Sou *' + n + '* e quero agendar um horário.', ''];
    var local = val('input[name=local]:checked'), tipo = val('input[name=tipo]:checked'), joia = val('select[name=joia]'), per = val('select[name=per]'), ideia = val('textarea');
    if (local) l.push('*Onde:* ' + local);
    if (tipo) l.push('*Tipo:* ' + tipo);
    if (joia) l.push('*Joia:* ' + joia);
    if (per) l.push('*Melhor período:* ' + per);
    if (ideia) l.push('*Ideia:* ' + ideia);
    l.push('', '(pedido enviado pelo site)');
    window.open(wa(l.join('\n')), '_blank');
  });
})();
