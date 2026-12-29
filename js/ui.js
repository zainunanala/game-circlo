/* Interface: menus, HUD, dialogue, lesson steps, world map, character, collection, settings. */
(function () {
  'use strict';
  const C = window.CIRCLO, U = C.util, P = C.progress, E = U.esc;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const UI = (C.ui = { open: null });
  const play = (n) => C.audio.play(n);

  // ---------- icons (one stroke family) ----------
  const I = {
    petal: '<circle cx="12" cy="12" r="2.200"/><path d="M12 9.800c-3-3-2-6.800 0-6.800s3 3.800 0 6.800zM14.100 11.300c1.900-3.800 5.800-3.600 6.400-1.700s-2.300 3.700-6.400 1.700zM13.300 13.800c4.200.7 5.200 4.500 3.600 5.600s-4.400-1.600-3.600-5.600zM10.700 13.800c.8 4-2 6.700-3.600 5.600s-.6-4.900 3.600-5.600zM9.900 11.300c-4.100 2-7 .2-6.400-1.700s4.500-2.100 6.400 1.700z"/>', sun: '<circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>',
    dawn: '<path d="M2.500 18h19M6 18a6 6 0 0 1 12 0M12 9V3.500m0 0L9.500 6M12 3.500 14.500 6M4.500 11.500 6 12.700M19.500 11.500 18 12.700"/>', dusk: '<path d="M2.500 18h19M6 18a6 6 0 0 1 12 0M12 3.500V9m0 0L9.500 6.500M12 9l2.500-2.500M4.500 11.500 6 12.700M19.500 11.500 18 12.700M7 21h10"/>', moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
    leaf: '<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19 14 10"/>', snow: '<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200 3.800 16.800M9.500 4 12 6.500 14.500 4M9.500 20l2.500-2.500 2.500 2.500"/>',
    poin: '<path d="m12 3 2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z"/>', map: '<path d="m3 6 6-2.5 6 2.5 6-2.5V18l-6 2.5L9 18l-6 2.5z"/><path d="M9 3.5V18M15 6v14.5"/>',
    up: '<path d="M12 19V5m-6 6 6-6 6 6"/>', down: '<path d="M12 5v14m-6-6 6 6 6-6"/>',
    menu: '<path d="M5 8h14M5 16h14"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', lock: '<rect x="5.5" y="11" width="13" height="9" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', next: '<path d="M5 12h14m-6-6 6 6-6 6"/>', back: '<path d="M19 12H5m6-6-6 6 6 6"/>', wing: '<path d="M4 6c8-1 15 3 16 12-5 0-8-1-9.500-4C7 13 4.500 11 4 6z"/>',
    mirror: '<circle cx="12" cy="10" r="7"/><path d="M12 17v4M8.500 21h7M9 9.500 11.500 7"/>', stone: '<path d="m4 17 3-9 6-4 6 5 1.500 8-6 3.500H8z"/><path d="m7 8 5 4 7-3M12 12l1 8"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>', seed: '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 9c0-3.500 2.500-5.500 7-5.500 0 4-3 6-7 6"/>',
    rain: '<path d="M7 14.500a4 4 0 0 1 .3-8A5.500 5.500 0 0 1 18 8a3.300 3.300 0 0 1-.5 6.500z"/><path d="m8.500 17.500-1 3M12.500 17.500l-1 3M16.500 17.500l-1 3"/>', smile: '<circle cx="12" cy="12" r="9"/><path d="M8.500 14.500c2 2.500 5 2.500 7 0M9 9.500v.5M15 9.500v.5"/>',
    voice: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/>',
    ear: '<path d="M7 10a5.500 5.500 0 0 1 11 0c0 4-3.500 4.500-3.500 7.500A3.500 3.500 0 0 1 8 19"/><path d="M10 10.500a2.500 2.500 0 0 1 5 0c0 1.800-2 2-2 4"/>',
    hand: '<path d="M7 12V6.500a1.500 1.500 0 0 1 3 0V11M10 11V4.500a1.500 1.500 0 0 1 3 0V11M13 11V5.500a1.500 1.500 0 0 1 3 0V13M16 9.500a1.500 1.500 0 0 1 3 0V15c0 4-2.500 6-6 6-3 0-4.500-1.500-6-4l-2.500-4a1.500 1.500 0 0 1 2.500-1.500L7 13"/>',
    star: '<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M10.500 18h3M12 13.500c-2-1.300-2.500-2.300-2.500-3.200a1.300 1.300 0 0 1 2.500-.5 1.300 1.300 0 0 1 2.500.5c0 .9-.5 1.900-2.500 3.200z"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.500 6a2.800 2.800 0 0 0 5 0zM19 7l-2.500 6a2.800 2.800 0 0 0 5 0z"/>',
    pause: '<circle cx="12" cy="12" r="8.500"/><path d="M10 9v6M14 9v6"/>',
    foot: '<ellipse cx="8" cy="8" rx="2.500" ry="4"/><path d="M6 14.500h4c0 2-.7 3-2 3s-2-1-2-3z"/><ellipse cx="16" cy="11" rx="2.500" ry="4"/><path d="M14 17.500h4c0 2-.7 3-2 3s-2-1-2-3z"/>',
    search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5M8 10.500l2 2 3.500-4"/>',
    key: '<circle cx="8" cy="8.500" r="4.500"/><path d="m11.500 11.500 8 8M16 16l2.500-2.500M18.500 18.500 20.500 16.500"/>',
    bulb: '<path d="M9 17c0-2.500-3-3.500-3-7.500a6 6 0 0 1 12 0c0 4-3 5-3 7.500zM9.500 20.500h5M12 17v-5M10 10.500l2 1.500 2-1.500"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2.500"/>',
    coin: '<ellipse cx="12" cy="7" rx="7.500" ry="3.500"/><path d="M4.500 7v5c0 2 3.300 3.500 7.500 3.500s7.500-1.500 7.500-3.500V7M4.500 12v5c0 2 3.300 3.500 7.500 3.500s7.500-1.500 7.500-3.500v-5"/>',
    pulse: '<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z"/><path d="M5 12h4l1.500-3 2.500 5 1.500-2H19"/>',
    heart: '<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z"/>', flag: '<path d="M6 21V4h12l-3 4 3 4H6"/>', steps: '<path d="M3 20h5v-5h5v-5h5V5h3"/>', chat: '<path d="M4 5h16v11h-9l-4 4v-4H4z"/><path d="M8 10.500h8"/>', flame: '<path d="M12 21c-4 0-6.500-2.500-6.500-6 0-4 4-6 5-12 4 2.500 8 7 8 12 0 3.500-2.500 6-6.500 6z"/><path d="M12 21c-2-1-2.500-3.500 0-6 2.500 2.500 2 5 0 6z"/>',
    home: '<path d="m3.500 11.500 8.500-7 8.500 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>', link: '<circle cx="8.500" cy="12" r="5"/><circle cx="15.500" cy="12" r="5"/>', shield: '<path d="M12 3 5 6v5.500c0 4.500 3 7.500 7 9.500 4-2 7-5 7-9.500V6z"/><path d="m9 11.500 2.500 2.500 4-4.500"/>', calendar: '<rect x="4" y="5.500" width="16" height="15" rx="2.500"/><path d="M4 10.500h16M8.500 3v4M15.500 3v4M9 15l2 2 4-4"/>',
    book: '<path d="M12 6.500C9 4.500 6 4.500 3.500 5v13.500c2.500-.5 5.500-.5 8.500 1.500 3-2 6-2 8.500-1.500V5C18 4.500 15 4.500 12 6.500zM12 6.500V20"/>', orb: '<path d="M6 21V4M6 5c4-2.500 7 2 12 0v8.500c-5 2-8-2.500-12 0"/>'
  };
  const icon = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.orb}</svg>`;
  UI.icon = icon;

  // ---------- skeleton ----------
  document.body.insertAdjacentHTML('beforeend', `
    <div id="hud" hidden>
      <div id="quest" role="status"><span id="q-ic">${icon('orb')}</span><div><b id="q-title"></b><span id="q-sub"></span></div><i id="q-pips"></i></div>
      <div id="tools"><span id="count">${icon('poin')}<span><b id="light">Lv 1</b><i><s></s></i></span></span>
        <button class="round" data-go="map" aria-label="Peta dunia">${icon('map')}</button><button class="round" data-go="pause" aria-label="Menu">${icon('menu')}</button></div>
      <button id="mini" data-go="local" aria-label="Peta sekitar"><canvas width="264" height="264"></canvas></button><button id="jam" data-go="time" aria-label="Ganti waktu"><i></i><b></b></button>
      <div id="side"><button class="round" data-go="cari" id="cari" aria-label="Cari NPC dengan panah" title="Cari NPC">${icon('compass')}</button><button class="round" data-go="materi" id="pals" aria-label="Materi dari Kelip dan Pucuk"><img src="${C.portrait('kelip')}" alt=""></button><button class="round" data-go="emotes" aria-label="Ekspresi">${icon('smile')}</button><button class="round" data-go="season" id="season" aria-label="Ganti musim"></button></div>
      <div id="marker"><i></i><span><b></b><em></em></span></div>
      <button id="act"><kbd>E</kbd><span></span></button>
      <div id="stick"><i></i></div><button id="fly" aria-label="Terbang. Saat di udara, tahan untuk naik">${icon('wing')}<span>Terbang</span></button><button id="turun" aria-label="Tahan untuk turun, ketuk sekali untuk mendarat" hidden>${icon('down')}<span>Turun</span></button>
    </div>
    <div id="echo" role="status"></div><div id="toast" role="status"></div>
    <div id="title-card"><p></p><h2></h2><span></span></div>
    <div id="talk" role="dialog" aria-label="Percakapan" hidden><div class="who"><b></b><span></span></div><p aria-live="polite"></p><div class="row"></div></div>
    <div id="screen" hidden></div><div id="veil" class="on"></div>`);
  const screen = $('#screen'), talk = $('#talk');
  C.loading.show('Menyiapkan Lumora');
  const face = (id) => `<img class="pal" src="${C.portrait(id)}" alt="${C.companions[id].name}">`;

  // ---------- small feedback ----------
  let toastT, echoT;
  UI.toast = (html, ms) => { const e = $('#toast'); e.innerHTML = html; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms || 3200); };
  UI.echo = (text, who) => { const e = $('#echo'); e.innerHTML = who ? `<span class="say">${face(who)}<span><b>${C.companions[who].name}</b>${E(text)}</span></span>` : E(text); e.classList.add('on'); clearTimeout(echoT); echoT = setTimeout(() => e.classList.remove('on'), 4500 + text.length * 35); };
  const hush = () => ['toast', 'echo'].forEach((i) => $('#' + i).classList.remove('on'));
  UI.titleCard = (a, b, c) => { const e = $('#title-card'); $('p', e).textContent = a; $('h2', e).textContent = b; $('span', e).textContent = c || ''; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  // veil(true) shows the loading picture; veil(true, false) is a plain fade
  UI.veil = async (on, label) => { const v = $('#veil'); if (on) label === false ? (v.className = 'plain on') : C.loading.show(label); else { if (!v.classList.contains('plain')) await C.loading.finish(); v.classList.remove('on'); } await new Promise((r) => setTimeout(r, C.reducedMotion ? 60 : 650)); };
  let jam = ''; UI.clock = () => { const t = C.timeNow(), k = t.name + ' ' + C.clock(); if (k === jam) return; jam = k; const e = $('#jam'); $('i', e).innerHTML = icon(t.icon); $('b', e).textContent = k; };
  UI.hud = (on) => { $('#hud').hidden = !on; };

  // ---------- XP and clothes ----------
  const num = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, '.');
  const xpBar = (v) => { const l = P.level(v); return `<div class="xp"><b>Level ${l.n}</b><i><s style="width:${Math.round(l.part * 100)}%"></s></i><span>${l.top ? num(l.xp) + ' XP · level tertinggi' : num(l.xp) + ' / ' + num(l.next) + ' XP'}</span></div>`; };
  // tells what was earned since `before`; false when nothing was
  UI.gained = (before) => { const n = P.xp() - before, l = P.level(); if (n <= 0) return false; UI.toast(`${icon('poin')} +${num(n)} XP${l.n > P.level(before).n ? ` · <b>Naik ke Level ${l.n}!</b>` : ''}`); return true; };
  const picture = (b, L) => { const tall = b.dataset.set, [g, i] = tall ? tall.split(',') : [], src = tall ? C.gear.setThumb(C.wardrobe.sets[g][1][i].look) : C.avatar.thumb(b.dataset.thumb, b.dataset.v, L); $('canvas', b).getContext('2d').drawImage(src, 0, 0); };
  const frame = (b) => { const k = document.createElement('canvas'); k.width = 120; k.height = b.dataset.set ? 170 : 120; b.prepend(k); };
  const lockInfo = (kind, id, name) => { const q = P.lockOf(kind, id); UI.toast(`${icon('lock')} <b>${E(name)}</b> terbuka setelah pelajaran “${E(q.title)}” di Dunia ${q.world}.`, 4200); play('salah'); };

  // ---------- HUD ----------
  UI.flying = (on) => { $('#turun').hidden = !on; $('#fly').innerHTML = icon(on ? 'up' : 'wing') + `<span>${on ? 'Naik' : 'Terbang'}</span>`; };
  let hudKey = '';
  UI.updateHud = (o) => {
    const key = [o.title, o.sub, o.done, o.total, o.icon, P.xp(), o.act].join('|');
    if (key !== hudKey) {
      hudKey = key; $('#q-title').textContent = o.title; $('#q-sub').textContent = o.sub; $('#q-ic').innerHTML = icon(o.icon || 'orb');
      $('#q-pips').innerHTML = o.total ? Array.from({ length: o.total }, (_, i) => `<s class="${i < o.done ? 'on' : ''}"></s>`).join('') : '';
      const l = P.level(); $('#light').textContent = 'Lv ' + l.n; $('#count s').style.width = l.part * 100 + '%'; $('#count').title = 'Level ' + l.n + ', ' + (l.top ? num(l.xp) + ' XP' : num(l.xp) + ' dari ' + num(l.next) + ' XP'); const a = $('#act'); a.classList.toggle('on', !!o.act); $('span', a).textContent = o.act || '';
    }
    const m = $('#marker'); m.hidden = !o.marker; if (o.marker) { m.style.transform = `translate(${o.marker.x}px,${o.marker.y}px)`; m.classList.toggle('edge', o.marker.edge); $('i', m).style.transform = `rotate(${o.marker.angle}rad)`; m.classList.toggle('cari', o.marker.seek); $('b', m).textContent = o.marker.name; $('em', m).textContent = o.marker.dist + ' m'; const s = $('span', m), x = o.marker.x; s.style.left = Math.max(0, 74 - x) - Math.max(0, x + 74 - innerWidth) + 'px'; }
  };

  // ---------- dialogue ----------
  // Resolves with the index of the chosen reply (0 when there are no choices).
  // story: the choices are answers in a branching story. They are listed in random order, one per line.
  UI.dialogue = (who, role, lines, choices, story) => new Promise((resolve) => {
    hush(); UI.open = 'talk'; talk.hidden = false; $('.who b', talk).textContent = who; $('.who span', talk).textContent = role || '';
    const p = $('p', talk), row = $('.row', talk); let i = 0, timer = 0, n = 0;
    const finish = (r) => { clearInterval(timer); talk.hidden = true; talk.classList.remove('pilih'); UI.open = null; resolve(r); };
    const line = () => {
      const text = lines[i], last = i === lines.length - 1, ask = !!(story && last && choices); n = 0; talk.classList.toggle('pilih', ask); play('talk');
      const full = () => { clearInterval(timer); timer = 0; p.textContent = text; };
      row.innerHTML = ask ? U.shuffle(choices.map((c, k) => k)).map((k, j) => `<button class="opt" data-k="${k}"><b>${j + 1}</b>${E(choices[k])}</button>`).join('') : last && choices ? choices.map((c, k) => `<button class="btn ${k ? '' : 'main'}" data-k="${k}">${E(c)}</button>`).join('') : `<span class="dots">${lines.map((_, k) => `<s class="${k <= i ? 'on' : ''}"></s>`).join('')}</span><button class="btn main" data-n>${last ? 'Baik' : 'Lanjut'} ${icon('next')}</button>`;
      p.innerHTML = '<span></span><em></em>'; const a = p.firstChild, b = p.lastChild; b.textContent = text;
      clearInterval(timer); if (C.reducedMotion) full(); else timer = setInterval(() => { n += 2; a.textContent = text.slice(0, n); b.textContent = text.slice(n); if (n >= text.length) full(); }, 26);
      $$('button', row).forEach((x) => (x.onclick = () => { if (timer) return full(); if (x.dataset.k) { play('click'); return finish(+x.dataset.k); } if (++i < lines.length) line(); else finish(0); }));
      $('button', row).focus({ preventScroll: true });
    };
    line();
  });

  // ---------- panels ----------
  const show = (name, html, cls) => {
    hush(); UI.open = name; screen.className = cls || ''; screen.innerHTML = html; screen.hidden = false; document.body.dataset.screen = name;
    const f = $('[autofocus]', screen) || $('h2', screen); if (f) { if (f.tagName === 'H2') f.tabIndex = -1; f.focus({ preventScroll: true }); }
  };
  UI.close = () => { screen.hidden = true; screen.innerHTML = ''; UI.open = null; delete document.body.dataset.screen; };
  const closeBtn = (label) => `<button class="round x" data-close aria-label="${label || 'Tutup'}">${icon('close')}</button>`;

  // ---------- lesson steps ----------
  const STEPS = ['Cerita', 'Pelajari', 'Tantangan', 'Kuis', 'Refleksi'];
  let leave = null;
  const step = (q, n, body, run) => new Promise((resolve, reject) => {
    leave = () => { leave = null; UI.close(); reject(new Error('leave')); };
    show('mission', `<section class="panel lesson" role="dialog" aria-label="${E(q.title)}">
      <header><div><small>${E(C.world(q.world).name)}${/^Series/.test(q.source.booklet) ? ' · Booklet ' + E(q.source.booklet) : ''}</small><h2>${E(q.title)}</h2></div>${closeBtn('Simpan dan keluar dari misi')}</header>
      <ol class="steps">${STEPS.map((s, i) => `<li class="${i < n ? 'done' : i === n ? 'now' : ''}"><s></s><span>${s}</span></li>`).join('')}</ol><div class="body">${body || ''}</div></section>`, 'mid');
    run($('.body', screen), (v) => { leave = null; resolve(v); });
  });
  const nextBtn = (t) => `<button class="btn main" data-next>${t || 'Lanjut'} ${icon('next')}</button>`;

  UI.learn = (q, cards) => step(q, 1, '', (el, done) => {
    let i = 0; const draw = () => {
      const pal = i % 2 ? 'pucuk' : 'kelip'; el.innerHTML = `<article class="card told">${face(pal)}<div><small>${C.companions[pal].name} · ${i + 1} dari ${cards.length}</small><h3>${E(cards[i].h)}</h3><p>${E(cards[i].t)}</p></div></article><footer>${i ? `<button class="btn" data-prev>${icon('back')} Kembali</button>` : '<span></span>'}${nextBtn(i === cards.length - 1 ? 'Aku paham' : 'Lanjut')}</footer>`;
      const b = $('[data-prev]', el); if (b) b.onclick = () => { i--; play('click'); draw(); };
      const n = $('[data-next]', el); n.onclick = () => { play('click'); if (++i < cards.length) draw(); else done(); }; n.focus({ preventScroll: true });
    }; draw();
  });

  const CH = {
    // choose what fits you; there is no wrong answer
    pick(el, c, done) {
      el.innerHTML = `<h3>${E(c.prompt)}</h3>${c.groups.map((g) => `<fieldset><legend>${E(g.label)}</legend><div class="chips">${g.items.map((x) => `<button class="chip" aria-pressed="false">${E(x)}</button>`).join('')}</div></fieldset>`).join('')}<footer><span class="hint"></span><button class="btn main" data-next disabled>Selesai</button></footer>`;
      const n = $('[data-next]', el), upd = () => { const k = $$('.chip[aria-pressed=true]', el).length; n.disabled = k < c.min; $('.hint', el).textContent = k < c.min ? `Pilih ${c.min - k} lagi` : `${k} terpilih`; };
      $$('.chip', el).forEach((b) => (b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); play('click'); upd(); })); upd();
      n.onclick = () => { const r = $$('fieldset', el).map((f) => [$('legend', f).textContent, $$('.chip[aria-pressed=true]', f).map((b) => b.textContent)]).filter((x) => x[1].length); play('good');
        el.innerHTML = `<div class="result"><h3>${E(c.resultTitle)}</h3>${r.map(([a, b]) => `<p><small>${E(a)}</small>${E(b.join(', '))}</p>`).join('')}</div><p class="fb ok">${E(c.done)}</p><footer><span></span>${nextBtn()}</footer>`; $('[data-next]', el).onclick = () => done(r.map(([a, b]) => a + ' ' + b.join(', ')).join('. ')); $('[data-next]', el).focus(); };
    },
    // one situation at a time, choose the matching group
    sort(el, c, done) {
      const cards = U.shuffle(c.cards); let i = 0; const draw = () => {
        const k = cards[i]; el.innerHTML = `<h3>${E(c.prompt)}</h3><article class="card scene"><small>${i + 1} dari ${cards.length}</small><p>${E(k.t)}</p></article><div class="bins">${c.bins.map((b, j) => `<button class="opt" data-j="${j}">${E(b)}</button>`).join('')}</div><p class="fb" role="status"></p><footer><span></span></footer>`;
        $$('.opt', el).forEach((b) => (b.onclick = () => { const f = $('.fb', el); if (+b.dataset.j !== k.bin) { b.classList.add('no'); b.disabled = true; f.className = 'fb no'; f.textContent = 'Hmm, belum pas. Baca lagi ceritanya, lalu coba pilihan lain.'; play('salah'); return; }
          b.classList.add('ok'); $$('.opt', el).forEach((x) => (x.disabled = true)); f.className = 'fb ok'; f.textContent = k.fb; play('benar'); $('footer', el).innerHTML = '<span></span>' + nextBtn(i === cards.length - 1 ? 'Selesai' : 'Lanjut'); const n = $('[data-next]', el); n.onclick = () => { play('click'); if (++i < cards.length) draw(); else done(); }; n.focus({ preventScroll: true }); }));
      }; draw();
    },
    // interest compass
    compass(el, c, done) {
      const score = {}; Object.keys(c.tags).forEach((k) => (score[k] = 0)); let i = 0; const draw = () => {
        const r = c.rounds[i]; el.innerHTML = `<p class="lead">${E(c.prompt)}</p><h3>${E(r.q)}</h3><div class="opts two">${r.options.map((o, k) => `<button class="opt" data-k="${k}">${E(o.t)}</button>`).join('')}</div><footer><span class="hint">${i + 1} dari ${c.rounds.length}</span></footer>`;
        $$('.opt', el).forEach((b) => (b.onclick = () => { score[r.options[+b.dataset.k].tag]++; play('click'); if (++i < c.rounds.length) draw(); else end(); }));
      };
      const end = () => { const s = Object.entries(score).sort((a, b) => b[1] - a[1]), top = s.filter((x) => x[1] === s[0][1]); play('good');
        el.innerHTML = `<h3>Kompasmu menunjuk ke ${E(top.map((x) => c.tags[x[0]][0]).join(' dan '))}</h3><div class="bars">${s.map(([k, v]) => `<div><span>${E(c.tags[k][0])}</span><i><b style="width:${(v / c.rounds.length) * 100}%"></b></i></div>`).join('')}</div>${top.map((x) => `<p class="fb ok">${E(c.tags[x[0]][1])}</p>`).join('')}<p class="hint">Ini petunjuk awal, bukan penentu. Minatmu boleh berubah.</p><footer><span></span>${nextBtn()}</footer>`; $('[data-next]', el).onclick = () => done('Kompas minat: ' + top.map((x) => c.tags[x[0]][0]).join(', ')); $('[data-next]', el).focus({ preventScroll: true }); };
      draw();
    },
    // tap in the right order
    order(el, c, done) {
      let i = 0; const list = U.shuffle(c.steps.map((t, k) => ({ t, k })));
      el.innerHTML = `<h3>${E(c.prompt)}</h3><div class="opts">${list.map((s) => `<button class="opt ord" data-k="${s.k}"><s></s>${E(s.t)}</button>`).join('')}</div><p class="fb" role="status"></p><footer><span></span></footer>`;
      $$('.opt', el).forEach((b) => (b.onclick = () => { const f = $('.fb', el); if (+b.dataset.k !== i) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); f.className = 'fb no'; f.textContent = c.hint; play('salah'); return; }
        $('s', b).textContent = ++i; b.classList.add('ok'); b.disabled = true; f.textContent = ''; f.className = 'fb'; if (i < c.steps.length) play('collect'); else { play('benar'); f.className = 'fb ok'; f.textContent = c.done; $('footer', el).innerHTML = '<span></span>' + nextBtn(); $('[data-next]', el).onclick = () => done(); $('[data-next]', el).focus({ preventScroll: true }); } }));
    }
  };
  C.challenges = CH; // new challenge types can be added here
  UI.challenge = (q, c) => step(q, 2, '', (el, done) => CH[c.type](el, c, done));

  UI.quiz = (q, list) => step(q, 3, '', (el, done) => {
    let i = 0, right = 0; const draw = () => {
      const z = list[i]; let first = true;
      el.innerHTML = `<p class="lead">Pertanyaan ${i + 1} dari ${list.length}</p><h3>${E(z.q)}</h3><div class="opts">${U.shuffle(z.options.map((o, k) => k)).map((k) => `<button class="opt" data-k="${k}">${E(z.options[k].t)}</button>`).join('')}</div><p class="fb" role="status"></p><footer><span></span></footer>`;
      $$('.opt', el).forEach((b) => (b.onclick = () => { const o = z.options[+b.dataset.k], f = $('.fb', el); f.textContent = o.fb; b.disabled = true;
        if (!o.ok) { first = false; b.classList.add('no'); f.className = 'fb no'; play('salah'); f.scrollIntoView({ block: 'nearest' }); return; }
        if (first) right++; b.classList.add('ok'); f.className = 'fb ok'; play('benar'); $$('.opt', el).forEach((x) => (x.disabled = true));
        $('footer', el).innerHTML = '<span></span>' + nextBtn(i === list.length - 1 ? 'Selesai' : 'Lanjut'); const n = $('[data-next]', el); n.onclick = () => { play('click'); if (++i < list.length) draw(); else done(right); }; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }));
    }; draw();
  });

  UI.reflect = (q, r, old) => step(q, 4, `<h3>${E(r.q)}</h3><div class="chips">${r.ideas.map((x) => `<button class="chip">${E(x)}</button>`).join('')}</div>
    <textarea rows="4" maxlength="500" aria-label="Refleksiku" placeholder="Tulis dengan kata-katamu sendiri">${E(old || '')}</textarea><p class="hint">Hanya tersimpan di perangkat ini, di Jurnalmu. Tidak ada yang menilai.</p><footer><button class="btn" data-skip>Lewati</button>${nextBtn('Simpan')}</footer>`, (el, done) => {
    const t = $('textarea', el); $$('.chip', el).forEach((b) => (b.onclick = () => { t.value = (t.value.trim() ? t.value.trim() + '. ' : '') + b.textContent; play('click'); }));
    $('[data-skip]', el).onclick = () => done(old || ''); $('[data-next]', el).onclick = () => done(t.value.trim());
  });

  UI.reward = (q, right, total, before, acc) => new Promise((resolve) => {
    const X = C.xpRule, own = X.lesson + right * X.right, more = P.xp() - before - own, up = P.level().n > P.level(before).n, g = P.gifts(q.id), L = C.save.look, any = g.sets.length + g.items.length;
    show('reward', `<section class="panel reward done" role="dialog" aria-label="Misi selesai"><div class="medal">${icon(q.badge.icon)}</div><small>Lencana baru</small><h2>${E(q.badge.name)}</h2><p>${E(q.badge.desc)}</p>
      <ul><li>${icon('poin')} +${own} XP</li>${more > 0 ? `<li>${icon('flag')} +${more} XP bonus satu dunia selesai</li>` : ''}<li>${icon('check')} ${right} dari ${total} tepat di percobaan pertama</li>${acc ? `<li>${icon('orb')} Aksesori baru: ${E(acc.name)}</li>` : ''}</ul>${up ? `<p class="up">Naik ke Level ${P.level().n}!</p>` : ''}${xpBar()}
      ${any ? `<div class="gift"><h3>Baju baru terbuka</h3><div class="thumbs">${g.sets.map((x) => `<button data-set="${x.key.slice(4)}" aria-pressed="false"><span>${E(x.name)}</span></button>`).join('')}${g.items.map((x) => `<button data-thumb="${x.kind}" data-v="${x.id}" aria-pressed="false"><span>${E(x.name)}</span></button>`).join('')}</div><p class="hint">Ketuk untuk langsung memakainya, atau cari nanti di menu Character.</p></div>` : ''}<button class="btn main" autofocus>Lanjutkan perjalanan</button></section>`, 'mid');
    $$('.gift button', screen).forEach((b) => { frame(b); picture(b, L); b.onclick = () => { if (b.dataset.set) { const [m, i] = b.dataset.set.split(','); Object.assign(L, C.wardrobe.sets[m][1][i].look); } else L[b.dataset.thumb] = b.dataset.v; L.custom = true; C.game.traveler.setLook(L); C.persist(); play('collect'); $$('.gift button', screen).forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
    $('.btn', screen).onclick = () => { play('click'); UI.close(); resolve(); };
  });

  // ---------- rare characters ----------
  const wearRare = (id, i) => { const S = C.save, L = S.look, v = C.wardrobe.rares.find((x) => x.id === id).list[i]; if (!L.rare) S.lookLama = { ...L }; Object.assign(L, v.look, { rare: id + i, custom: true }); C.game.traveler.setLook(L); C.game.traveler.state.collect = 0.9; play('collect'); C.persist(); };
  const rareGrid = () => { const open = P.rareOpen(); return C.wardrobe.rares.map((x) => `<div class="rare"><h3>${E(x.name)}</h3><div>${x.list.map((v, i) => `<button data-rare="${x.id},${i}" aria-pressed="${C.save.look.rare === x.id + i}" class="${open ? '' : 'kunci'}"><span>${open ? E(v.name) : icon('lock') + '???'}</span></button>`).join('')}</div></div>`).join(''); };
  const wireRare = (after) => $$('[data-rare]', screen).forEach((b) => { const [id, i] = b.dataset.rare.split(','), open = P.rareOpen(); b.prepend(C.rarePortrait(id, i, !open)); b.onclick = () => { if (!open) { play('salah'); return UI.toast(`${icon('lock')} Selesaikan semua pelajaran untuk membuka karakter rare. Sudah ${P.questsDone()} dari ${P.topicsTotal()}.`, 4200); } wearRare(id, +i); $$('[data-rare]', screen).forEach((x) => x.setAttribute('aria-pressed', x === b)); if (after) after(); }; });
  UI.rare = () => new Promise((resolve) => {
    C.save.rareSeen = true; C.persist(); play('triumph');
    show('rare', `<section class="panel wide rares" role="dialog" aria-label="Karakter rare terbuka"><small>Hadiah untuk ${P.topicsTotal()} pelajaran</small><h2>Karakter rare terbuka!</h2><p>Pilih satu untuk dipakai sekarang. Semuanya tersimpan di menu Character, tab Rare, dan bisa dipakai siapa saja.</p><div class="scroll">${rareGrid()}</div><footer><span></span><button class="btn main" autofocus>Nanti saja</button></footer></section>`, 'mid');
    const n = $('.btn', screen); wireRare(() => (n.textContent = 'Pakai yang ini')); n.onclick = () => { play('click'); UI.close(); resolve(); };
  });

  UI.card = (o) => new Promise((resolve) => { // general story card
    show(o.name || 'card', `<section class="panel reward" role="dialog"><div class="medal">${icon(o.icon || 'orb')}</div>${o.small ? `<small>${E(o.small)}</small>` : ''}<h2>${E(o.title)}</h2><p>${E(o.text)}</p><div class="row">${o.buttons.map((b, i) => `<button class="btn ${i ? '' : 'main'}" ${i ? '' : 'autofocus'}>${E(b)}</button>`).join('')}</div></section>`, o.cls || 'mid');
    $$('.btn', screen).forEach((b, i) => (b.onclick = () => { play('click'); UI.close(); resolve(i); }));
  });

  // Words over the scene, one line at a time (opening and ending)
  UI.verse = (lines, hold) => new Promise((resolve) => {
    show('verse', `<p id="verse" aria-live="polite"></p><button class="btn ghost skip">Lewati</button>`, 'cine'); let i = 0, t = 0; const v = $('#verse');
    const go = () => { if (i >= lines.length) return end(); v.classList.remove('on'); setTimeout(() => { if (UI.open !== 'verse') return; v.textContent = lines[i++]; v.classList.add('on'); t = setTimeout(go, hold || 4600); }, 700); };
    const end = () => { clearTimeout(t); if (UI.open === 'verse') UI.close(); resolve(); }; $('.skip', screen).onclick = end; go();
  });

  // ---------- main menu ----------
  UI.menu = () => {
    const has = C.save.started; UI.hud(false);
    const b = (id, t, dis) => `<button data-go="${id}" ${dis ? 'disabled' : ''} ${(id === 'continue' && has) || (id === 'start' && !has) ? 'autofocus' : ''}>${t}</button>`;
    show('menu', `<div class="home"><h1>CIRCLO<span>${C.tagline}</span></h1><nav aria-label="Menu utama">${b('start', 'Start Adventure')}${b('continue', 'Continue Journey', !has)}${b('map', 'World Map')}${b('character', 'Character')}${b('collection', 'Collection')}${b('settings', 'Settings')}</nav></div>`, 'bare');
  };
  UI.newGame = () => new Promise((resolve) => {
    const G = C.wardrobe.genders, L = C.save.look, warn = C.save.started; let age = 'young', gender = L.gender || 'perempuan';
    const look = () => (L.custom ? { ...L, gender } : { ...L, ...G.find((g) => g[0] === gender)[2], gender });
    show('new', `<section class="panel side" role="dialog" aria-label="Petualangan baru"><header><div><small>Petualangan baru</small><h2>Siapa pengelana kita?</h2></div>${closeBtn()}</header><div class="scroll">
      <fieldset><legend>Gender</legend><div class="trio">${G.map(([id, n]) => `<button class="opt" data-g="${id}" aria-pressed="${id === gender}">${n}</button>`).join('')}</div><p class="hint">${L.custom ? 'Penampilan yang sudah kamu atur tetap dipakai.' : 'Ini hanya tampilan awal. Semua pakaian dan rambut bisa dipakai siapa saja.'}</p></fieldset>
      <label class="field">Nama panggilan (boleh dikosongkan)<input maxlength="16" autocomplete="off" placeholder="Pengelana"></label>
      <fieldset><legend>Usiamu</legend><div class="ages"><button class="opt" data-a="young" aria-pressed="true"><b>10–13 tahun</b>Singkat, contoh sehari-hari</button><button class="opt" data-a="teen" aria-pressed="false"><b>14–18 tahun</b>Refleksi lebih dalam</button></div></fieldset>
      ${warn ? '<p class="fb no">Memulai baru akan menghapus perjalanan yang tersimpan di perangkat ini, termasuk XP dan baju hadiah.</p>' : ''}</div><footer><span></span><button class="btn main" data-ok>${warn ? 'Hapus dan mulai baru' : 'Mulai'}</button></footer></section>`, 'bare');
    const pick = (k, f) => $$(`[data-${k}]`, screen).forEach((b) => (b.onclick = () => { f(b.dataset[k]); play('click'); $$(`[data-${k}]`, screen).forEach((x) => x.setAttribute('aria-pressed', x === b)); })), wear = () => { C.game.traveler.setLook(look()); C.game.traveler.state.wave = 1.4; };
    pick('a', (v) => (age = v)); pick('g', (v) => { gender = v; wear(); }); wear();
    $('[data-ok]', screen).onclick = () => { const name = $('input', screen).value.trim(), l = look(); UI.close(); resolve({ name, age, look: l }); };
  });

  UI.pause = () => {
    const s = P.state(C.game.world.def.id);
    show('pause', `<section class="panel small" role="dialog" aria-label="Jeda"><header><div><small>${E(s.def.name)}</small><h2>Jeda sejenak</h2></div>${closeBtn('Lanjut bermain')}</header>${xpBar()}
      <div class="list"><button class="btn main" data-close autofocus>Lanjut bermain</button><button class="btn" data-go="map">World Map</button><button class="btn" data-go="local">Peta sekitar</button><button class="btn" data-go="cari">Cari NPC</button><button class="btn" data-go="materi">Materi Kelip dan Pucuk</button><button class="btn" data-go="character">Character</button><button class="btn" data-go="collection">Collection</button><button class="btn" data-go="settings">Settings</button><button class="btn" data-go="home">Simpan dan ke menu utama</button></div>
      <p class="hint keys">${C.isTouch ? 'Geser kiri untuk bergerak, geser kanan untuk melihat. Ketuk tombol sayap untuk terbang, tahan untuk naik. Tahan Turun untuk turun, ketuk sekali untuk mendarat.' : '<kbd>WASD</kbd> gerak <kbd>Shift</kbd> lari <kbd>Spasi</kbd> lompat <kbd>G</kbd> terbang dan mendarat. Di udara: <kbd>Spasi</kbd> naik <kbd>Q</kbd> turun <kbd>Shift</kbd> melaju. <kbd>E</kbd> interaksi <kbd>M</kbd> World Map <kbd>N</kbd> peta sekitar <kbd>C</kbd> cari NPC <kbd>K</kbd> materi <kbd>F</kbd> ekspresi. Seret mouse untuk melihat.'}</p></section>`, 'mid');
  };

  // ---------- world map ----------
  const other = () => C.nextSeason(C.save.season);
  const atlasHtml = (st, inert) => `<div class="atlas ${C.save.season}"><div class="paper"></div><svg class="route" viewBox="0 0 1200 1000" aria-hidden="true">${C.atlasPins.slice(1).map((p, i) => { const a = C.atlasPins[i], mx = (a[0] + p[0]) / 2 + (p[1] - a[1]) * 0.18, my = (a[1] + p[1]) / 2 - (p[0] - a[0]) * 0.18; return `<path class="${st[i + 1].unlocked ? 'on' : ''}" d="M${a[0]} ${a[1]}Q${mx} ${my} ${p[0]} ${p[1]}"/>`; }).join('')}</svg>
    ${st.map((s, i) => { const [x, y] = C.atlasPins[i], pos = `left:${x / 12}%;top:${y / 10}%;--a:${s.def.accent}`, note = !s.unlocked ? icon('lock') + 'Terkunci' : s.passed ? icon('check') + 'Selesai' : s.hasContent ? s.clear + '/' + s.topics + ' topik' : s.heard + '/' + s.topics + ' materi'; return `${s.unlocked ? '' : `<i class="mist" style="${pos}"></i>`}<${inert ? 'div' : 'button'} class="pin ${s.unlocked ? '' : 'locked'} ${s.passed ? 'lit' : ''}" data-w="${s.def.id}" style="${pos}"><b>${E(s.def.name)}</b><span>${note}</span></${inert ? 'div' : 'button'}>`; }).join('')}<div class="weather" aria-hidden="true"></div></div>`;
  const paint = () => { const a = $('.atlas,.chart', screen), id = C.save.season, s = C.season(id); if (!a) return; const big = a.classList.contains('atlas'); a.className = (big ? 'atlas ' : 'chart ') + id; const p = $('.paper', a); p.innerHTML = ''; p.appendChild(big ? C.atlas(id) : C.localMap(C.game.world, id)); $$('[data-season]', screen).forEach((b) => (b.innerHTML = icon(s.icon) + '<span>' + s.name + '</span>')); };
  const seasonBtn = '<button class="btn season" data-season aria-label="Ganti musim"></button>';
  const wireSeason = () => { $$('[data-season]', screen).forEach((b) => (b.onclick = () => { play('click'); C.game.setSeason(other()); paint(); })); paint(); };

  UI.map = (focusId) => {
    const st = C.worlds.map((w) => P.state(w.id)), cur = focusId || C.save.worldId;
    show('map', `<div class="mapview"><header><div><small>Atlas Lumora</small><h2>World Map</h2></div><p>${P.questsDone()} dari ${P.topicsTotal()} pelajaran selesai</p>${seasonBtn}${closeBtn()}</header><div class="sea">${atlasHtml(st)}</div><aside class="panel info" aria-live="polite"></aside></div>`, 'full');
    const info = $('.info', screen), pick = (id) => {
      const s = P.state(id), d = s.def; $$('.pin', screen).forEach((b) => b.classList.toggle('sel', +b.dataset.w === id));
      const here = C.game.mode === 'play' && C.game.world.def.id === id;
      info.innerHTML = `<div class="in"><small>Dunia ${id} · ${E(d.nama)}</small><h3>${E(d.name)}</h3><p>${E(d.desc)}</p><ul class="topics">${d.topics.map((t) => { const ok = P.topicDone(id, t); return `<li class="${ok ? 'ok' : ''}">${ok ? icon('check') : '<s></s>'}${E(t)}</li>`; }).join('')}</ul>
        <dl><div><dt>Materi dipelajari</dt><dd>${s.heard}/${s.topics}</dd></div>${s.hasContent ? `<div><dt>Misi selesai</dt><dd>${s.done}/${s.total}</dd></div>` : ''}</dl>
        ${s.unlocked && !s.passed && s.unread.length ? `<p class="hint">${s.hasContent ? 'Selesaikan misi dan pelajari materi topik lainnya' : 'Pelajari semua materi di sini'} untuk membuka dunia berikutnya.</p>` : ''}</div>
        <button class="btn" data-materi>${icon('book')} Materi Kelip dan Pucuk</button>${here ? '<button class="btn main" data-go="local">Lihat peta sekitar</button>' : s.unlocked ? `<button class="btn main" data-travel="${id}">Pergi ke sini</button>` : `<p class="hint">${icon('lock')} Selesaikan ${E(C.world(id - 1).name)} untuk membuka jalan.</p>`}${id === 8 && (P.allRestored() || C.dev) ? '<button class="btn" data-ending>Lihat perayaan akhir</button>' : ''}`;
      $('[data-materi]', info).onclick = () => { play('click'); UI.materi(id); }; const t = $('[data-travel]', info); if (t) t.onclick = () => { play('click'); UI.close(); C.game.travel(id, true); }; const e = $('[data-ending]', info); if (e) e.onclick = () => { UI.close(); C.game.ending(); };
    };
    $$('.pin', screen).forEach((b) => (b.onclick = () => { play('click'); pick(+b.dataset.w); })); pick(cur); wireSeason();
    const sea = $('.sea', screen), p = $('.pin.sel', screen); sea.scrollLeft = p.offsetLeft - sea.clientWidth / 2; sea.scrollTop = p.offsetTop - sea.clientHeight / 2;
  };
  // ---------- map of the surroundings ----------
  const pct = (v) => ((v + C.localView) / (C.localView * 2)) * 100;
  UI.localMap = () => {
    const w = C.game.world, o = C.game.guideTo(), me = C.game.debug.pos, d = w.def, at = (x, z) => `left:${pct(x)}%;top:${pct(z)}%`, tag = (x, z, name, cls) => `<span class="spot ${cls || ''}" style="${at(x, z)}"><i></i><b>${E(name)}</b></span>`;
    show('local', `<div class="mapview"><header><div><small>Dunia ${d.id} · ${E(d.nama)}</small><h2>Peta sekitar</h2></div>${seasonBtn}${closeBtn()}</header><div class="sea"><div class="chart"><div class="paper"></div>
      ${tag(0, 0, 'Tugu')}${w.npcs.map((n, i) => (n.guest ? '' : `<button class="spot ${n.kawan ? 'kawan' : n.resident ? 'warga' : 'peri'}" data-npc="${i}" style="${at(n.pos.x, n.pos.z)}" aria-label="Arahkan panah ke ${E(n.name)}"><i></i><b>${E(n.name)}</b></button>`)).join('')}
      <span class="goal" style="${at(o.pos.x, o.pos.z)}"></span><span class="me" style="${at(me.x, me.z)};--h:${Math.PI - C.game.facing()}rad"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 21 12 16.500 4 21z"/></svg></span><div class="weather" aria-hidden="true"></div></div></div>
      <aside class="panel info"><div class="in"><small>Tujuan berikutnya</small><h3>${E(o.title)}</h3><p>${E(o.sub)}</p><ul class="legend"><li><span class="k me"></span>Kamu</li><li><span class="k goal"></span>Tujuan</li><li><span class="k peri"></span>Peri dengan misi atau materi</li><li><span class="k warga"></span>Warga yang bisa disapa</li><li><span class="k kawan"></span>Kawan Lumora</li></ul><p class="hint">Ketuk nama di peta untuk mengarahkan panah.</p></div><button class="btn main" data-go="cari">${icon('compass')} Cari NPC</button><button class="btn" data-go="map">Buka World Map</button></aside></div>`, 'full'); wireSeason(); $$('[data-npc]', screen).forEach((b) => (b.onclick = () => { const n = w.npcs[+b.dataset.npc]; UI.close(); C.game.seek(n); }));
    const sea = $('.sea', screen), m = $('.chart .me', screen); sea.scrollLeft = m.offsetLeft - sea.clientWidth / 2; sea.scrollTop = m.offsetTop - sea.clientHeight / 2;
  };
  // everyone who lives in this world; choosing one points the arrow at them
  UI.cari = () => {
    const w = C.game.world, me = C.game.debug.pos, now = C.game.sought, far = (n) => Math.hypot(n.pos.x - me.x, n.pos.z - me.z), note = (n) => (n.quest ? (P.isDone(n.quest.id) ? 'Pelajaran selesai' : (P.quest(n.quest.id) ? 'Lanjutkan: ' : 'Pelajaran: ') + n.quest.title) : n.role || 'Peri penjaga'), color = (n) => (n.kawan ? '#cfb8ff' : n.resident ? '#bfe9c4' : '#ffb7cf');
    const list = w.npcs.filter((n) => !n.guest).map((n) => ({ n, d: far(n), k: n.quest && !P.isDone(n.quest.id) ? 0 : n.kawan ? 1 : 2 })).sort((a, b) => a.k - b.k || a.d - b.d);
    show('cari', `<section class="panel" role="dialog" aria-label="Cari NPC"><header><div><small>${E(w.def.nama)}</small><h2>Cari NPC</h2></div>${closeBtn()}</header><p class="lead">Pilih siapa yang ingin kamu temui. Panah di atas kepalamu akan menunjukkan arahnya.</p><div class="scroll"><div class="opts">`
      + `<button class="opt orang" data-i="-1" aria-pressed="${!now}"><i class="foto tujuan">${icon('flag')}</i><span><b>Ikuti pelajaran</b><small>Panah memilih tujuan berikutnya</small></span></button>`
      + list.map(({ n, d }, i) => `<button class="opt orang" data-i="${i}" aria-pressed="${now === n}"><i class="foto" style="--c:${color(n)}"></i><span><b>${E(n.name)}</b><small>${E(note(n))}</small></span><em>${Math.round(d)} m</em></button>`).join('') + '</div></div></section>', 'mid');
    $$('[data-i]', screen).forEach((b) => { const x = list[+b.dataset.i]; if (x && x.n.face) { const f = x.n.face; $('.foto', b).append(C.avatar.thumb('face', f.face, { skin: f.skin, eye: f.eye, lash: 'lentik' })); } b.onclick = () => { UI.close(); C.game.seek(x ? x.n : null); }; });
  };
  // small round map, redrawn a few times a second
  UI.mini = (o) => {
    const k = $('#mini canvas'), c = k.getContext('2d'), S = 264, R = 34, id = C.season(C.save.season).id, m = C.localMap(C.game.world, id), f = m.width / (C.localView * 2), z = S / (R * 2), X = (x) => (x - o.x + R) * z, Y = (y) => (y - o.z + R) * z; c.clearRect(0, 0, S, S); c.save(); c.beginPath(); c.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); c.clip(); c.fillStyle = C.mapPalette[id].sea[0]; c.fillRect(0, 0, S, S); c.drawImage(m, X(-C.localView), Y(-C.localView), m.width * (z / f), m.height * (z / f));
    const dot = (x, y, q, col) => { c.beginPath(); c.arc(x, y, q, 0, Math.PI * 2); c.fillStyle = col; c.fill(); c.strokeStyle = '#1a2150'; c.lineWidth = 4; c.stroke(); }; o.npcs.forEach((n) => dot(X(n.pos.x), Y(n.pos.z), 9, n.kawan ? '#cfb8ff' : n.resident ? '#bfe9c4' : '#ffb7cf')); c.restore();
    let gx = X(o.goal.x) - S / 2, gy = Y(o.goal.z) - S / 2; const l = Math.hypot(gx, gy), mx = S / 2 - 18; if (l > mx) { gx *= mx / l; gy *= mx / l; } dot(S / 2 + gx, S / 2 + gy, 12, '#ffd08a');
    c.save(); c.translate(S / 2, S / 2); c.rotate(Math.PI - o.heading); c.beginPath(); c.moveTo(0, -21); c.lineTo(15, 17); c.lineTo(0, 8); c.lineTo(-15, 17); c.closePath(); c.fillStyle = '#fffaf0'; c.fill(); c.strokeStyle = '#1a2150'; c.lineWidth = 5; c.lineJoin = 'round'; c.stroke(); c.restore();
  };

  // ---------- lessons told by the companions ----------
  UI.materi = (worldId, topic) => {
    const id = worldId || C.game.world.def.id, w = C.world(id), read = C.save.read || (C.save.read = {}), n = w.topics.filter((t) => read[t]).length;
    if (topic == null) {
      show('materi', `<section class="panel wide" role="dialog" aria-label="Materi dari Kelip dan Pucuk"><header><div class="duo">${face('kelip')}${face('pucuk')}<div><small>${Object.keys(read).length} dari ${P.topicsTotal()} topik sudah dipelajari</small><h2>Materi Kelip dan Pucuk</h2></div></div>${closeBtn()}</header>
        <div class="tabs worlds" aria-label="Pilih dunia">${C.worlds.map((x) => `<button data-w="${x.id}" aria-pressed="${x.id === id}" aria-label="Dunia ${x.id}: ${E(x.nama)}" title="${E(x.nama)}">${x.id}</button>`).join('')}</div>
        <div class="scroll"><h3>${E(w.nama)}</h3><p class="lead">${E(w.name)} · ${n} dari ${w.topics.length} topik</p><div class="opts">${w.topics.map((t, i) => `<button class="opt topic" data-i="${i}">${face(C.materi[t].oleh)}<span>${E(t)}</span>${read[t] ? icon('check') : icon('next')}</button>`).join('')}</div></div></section>`, 'mid');
      $$('[data-w]', screen).forEach((b) => (b.onclick = () => { play('click'); UI.materi(+b.dataset.w); })); $$('[data-i]', screen).forEach((b) => (b.onclick = () => { play('click'); UI.materi(id, +b.dataset.i); })); return;
    }
    const t = w.topics[topic], m = C.materi[t], a = m.oleh, b = a === 'kelip' ? 'pucuk' : 'kelip', say = (who, text) => `<div class="say ${who}">${face(who)}<div><b>${C.companions[who].name}</b><p>${E(text)}</p></div></div>`;
    show('materi', `<section class="panel wide" role="dialog" aria-label="${E(t)}"><header><div><small>${E(w.nama)}</small><h2>${E(t)}</h2></div>${closeBtn()}</header><div class="scroll">${m.poin.map((p) => say(a, p)).join('')}${C.save.age === 'teen' ? say(b, m.remaja) : ''}
      <div class="result"><h3>Coba ini</h3><p>${E(m.coba)}</p></div>${say(b, m.tanya)}</div><footer><button class="btn" data-all>${icon('back')} Semua topik</button><button class="btn main" data-ok>${read[t] ? 'Sudah dipelajari' : 'Aku mengerti'}</button></footer></section>`, 'mid');
    $('[data-all]', screen).onclick = () => { play('click'); UI.materi(id); }; $('[data-ok]', screen).onclick = () => { const xp = P.xp(), first = !read[t]; if (first) { read[t] = true; C.game.gain(); play('good'); if (C.save.started) C.persist(); } else play('click'); UI.materi(id); if (first) UI.gained(xp); };
  };

  // The journey opens on the atlas, then dives into the first world.
  UI.openingMap = () => new Promise((resolve) => {
    show('opening', `<div class="sea">${atlasHtml(C.worlds.map((w) => P.state(w.id)), true)}</div><div class="panel begin"><small>Atlas Lumora</small><h2>Perjalananmu dimulai di sini</h2><p>Delapan negeri, lima musim. Selesaikan satu dunia untuk membuka dunia berikutnya.</p><div class="row">${seasonBtn}<button class="btn main" data-go-in autofocus>Mulai perjalanan ${icon('next')}</button></div></div>`, 'full opening'); wireSeason();
    const sea = $('.sea', screen), a = $('.atlas', screen); sea.scrollLeft = 0; sea.scrollTop = sea.scrollHeight; $('.pin', screen).classList.add('sel');
    $('[data-go-in]', screen).onclick = () => { play('secret'); a.style.transformOrigin = `${C.atlasPins[0][0] / 12}% ${C.atlasPins[0][1] / 10}%`; a.classList.add('dive'); $('.begin', screen).classList.add('gone'); setTimeout(() => UI.veil(true).then(() => { UI.close(); resolve(); }), C.reducedMotion ? 0 : 900); };
  });

  // ---------- character ----------
  let charTab = 'gaya';
  UI.character = (tab) => {
    if (typeof tab === 'string') charTab = tab; const L = C.save.look, D = C.wardrobe, V = (k) => (L[k] == null ? '' : L[k]);
    const TABS = { gaya: 'Gaya', setelan: 'Setelan', rare: 'Rare', tubuh: 'Tubuh', rambut: 'Rambut', wajah: 'Wajah', atasan: 'Atasan', luaran: 'Luaran', bawahan: 'Bawahan', sepatu: 'Sepatu', kaki: 'Kaki', sayap: 'Sayap', tongkat: 'Tongkat', hiasan: 'Hiasan' };
    const set = (t, html) => `<fieldset>${t ? `<legend>${t}</legend>` : ''}${html}</fieldset>`, dots = (t, k, list) => set(t, `<div class="sw">${list.map(([n, v, c]) => `<button data-k="${k}" data-v="${v}" style="--c:${c}" aria-label="${n}" title="${n}" aria-pressed="${V(k) === v}"></button>`).join('')}</div>`), sw = (t, k, list) => dots(t, k, list.map(([n, c]) => [n, c, c || '#fff6e3']));
    const pick = (t, k, list) => set(t, `<div class="chips">${list.map(([v, n]) => `<button class="chip" data-k="${k}" data-v="${v}" aria-pressed="${V(k) === v}">${E(n)}</button>`).join('')}</div>`);
    const thumbs = (t, k, list) => list.length ? set(t, `<div class="thumbs">${list.map(([v, n]) => { const ok = P.owns(k, v); return `<button data-k="${k}" data-v="${v}" data-thumb="${k}" aria-pressed="${V(k) === v}" class="${ok ? '' : 'kunci'}"><span>${ok ? '' : icon('lock')}${E(n)}</span></button>`; }).join('')}</div>`) : '';
    const locked = (list) => { const l = list.filter(Boolean).length; return l < list.length ? `<p class="hint kuncian">${icon('lock')} ${l} dari ${list.length} terbuka. Selesaikan pelajaran untuk membuka sisanya.</p>` : ''; }, wear = (k, l) => locked(P.free(l).filter((x) => x.id !== 'none').map((x) => P.owns(k, x.id)));
    const acc = (t, slot) => set(t, `<div class="opts two"><button class="opt" data-k="${slot}" data-v="" aria-pressed="${!L[slot]}">Tanpa</button>${C.accessories.filter((a) => a.slot === slot).map((a) => { const ok = P.hasAccessory(a); return `<button class="opt" data-k="${slot}" data-v="${a.id}" aria-pressed="${L[slot] === a.id}" ${ok ? '' : 'disabled'}>${ok ? '' : icon('lock')}<span>${E(a.name)}${ok ? '' : `<small>${E(a.hint)}</small>`}</span></button>`; }).join('')}</div>`);
    const names = (l) => P.free(l).map((x) => [x.id, x.name]), groups = (k, list, g) => g.map(([label, a, b]) => thumbs(label, k, names(list.slice(a, b)))).join('');
    const batik = (k, l, t) => thumbs('Batik Jawa (gratis)', k, names(l.filter((x) => x.gratis))) + thumbs(t || 'Lainnya', k, names(l.filter((x) => !x.gratis))), starts = [...D.presets, ...D.genders.map(([, n, look]) => ({ name: 'Awal ' + n.toLowerCase(), look }))], body = {
      gaya: () => set('Gender', `<div class="trio">${D.genders.map(([id, n]) => `<button class="opt" data-g="${id}" aria-pressed="${L.gender === id}">${n}</button>`).join('')}</div><p class="hint">Gender tidak membatasi pakaian. Semuanya bisa dipakai siapa saja.</p>`) + set('Mulai dari gaya', `<div class="chips">${starts.map((p, i) => `<button class="chip dot" data-preset="${i}"><i style="background:${p.look.skin};border-color:${p.look.hairColor}"></i>${E(p.name)}</button>`).join('')}</div>`) + '<button class="btn" data-random>Acak semuanya</button>',
      setelan: () => locked(D.sets.flatMap(([, l], g) => l.map((x, i) => P.ownsSet(g, i)))) + D.sets.map((s, g) => [s, g]).sort((a, b) => !!b[0][2] - !!a[0][2]).map(([[label, list], g]) => set(label, `<div class="thumbs tall">${list.map((s, i) => { const ok = P.ownsSet(g, i); return `<button data-set="${g},${i}" class="${ok ? '' : 'kunci'}"><span>${ok ? '' : icon('lock')}${E(s.name)}</span></button>`; }).join('')}</div>`)).join(''),
      rare: () => `<p class="hint kuncian">${P.rareOpen() ? 'Semuanya bisa dipakai siapa saja. Sayap dan tongkatmu tetap ikut.' : `${icon('lock')} Terbuka setelah semua pelajaran selesai. Sudah ${P.questsDone()} dari ${P.topicsTotal()}.`}</p>${rareGrid()}${L.rare && C.save.lookLama ? '<button class="btn" data-lama>Kembali ke avatarku</button>' : ''}`,
      tubuh: () => sw('Warna kulit', 'skin', D.skins) + '<p class="hint">Rona pipi, telinga, tangan, dan kaki mengikuti warna kulit.</p>' + pick('Antena', 'antenna', D.antennas) + pick('Telinga', 'ears', D.ears),
      rambut: () => pick('Model rambut', 'hair', P.free(D.hairs)) + sw('Warna rambut', 'hairColor', D.hairColors) + pick('Jepit rambut', 'clip', D.clips),
      wajah: () => dots('Warna mata', 'eye', D.eyes.map(([id, n, c]) => [n, id, c[2] === '#2a2238' ? c[0] : c[2]])) + pick('Bulu mata', 'lash', D.lashes) + pick('Kacamata', 'glasses', D.glasses) + thumbs('Ekspresi sehari-hari', 'face', [['awal', 'Bawaan'], ...P.free(D.faces)]),
      atasan: () => wear('top', D.tops) + groups('top', D.tops, D.topGroups), luaran: () => wear('outer', D.outers) + thumbs('', 'outer', names(D.outers)), bawahan: () => wear('bottom', D.bottoms) + groups('bottom', D.bottoms, D.bottomGroups), sepatu: () => batik('shoes', D.shoes),
      kaki: () => '<p class="hint">Terlihat saat memakai rok atau celana pendek.</p>' + thumbs('Kaus kaki', 'legwear', names(D.legwears.slice(0, 5))) + thumbs('Penghangat kaki', 'legwear', names(D.legwears.slice(5))),
      sayap: () => pick('Sayap tampil', 'wingMode', D.wingModes) + thumbs('Bentuk sayap', 'wings', D.wings) + sw('Warna sayap', 'wingColor', D.wingColors), tongkat: () => thumbs('Tongkat kayu', 'staff', D.staffs),
      hiasan: () => batik('hat', D.hats, 'Topi') + thumbs('Tas', 'bag', names(D.bags)) + thumbs('Leher', 'scarf', names(D.scarves)) + acc('Hadiah perjalanan: kepala', 'head') + acc('Hadiah perjalanan: leher', 'neck')
    }[charTab]();
    show('character', `<section class="panel side" role="dialog" aria-label="Karakter"><header><div><small>${E(C.save.name || 'Pengelana')}</small><h2>Character</h2></div>${closeBtn('Selesai')}</header>${xpBar()}<div class="tabs">${Object.entries(TABS).map(([k, v]) => `<button data-t="${k}" aria-pressed="${k === charTab}">${v}</button>`).join('')}</div><div class="scroll">${body}</div></section>`, 'bare');
    // pictures are drawn only when they scroll into view
    const seen = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { seen.unobserve(x.target); picture(x.target, L); } }), { root: $('.scroll', screen), rootMargin: '200px' }); $$('[data-thumb],[data-set]', screen).forEach((b) => { frame(b); seen.observe(b); }); wireRare(() => { if (!$('[data-lama]', screen)) UI.character('rare'); }); if ($('[data-lama]', screen)) $('[data-lama]', screen).onclick = () => { Object.assign(L, C.save.lookLama, { rare: null }); T.state.wave = 1.4; apply(); UI.character('rare'); };
    const T = C.game.traveler, apply = () => { L.custom = true; T.setLook(L); play('collect'); C.persist(); }, on = (sel, f) => $$(sel, screen).forEach((b) => (b.onclick = () => f(b))), press = (sel, b) => $$(sel, screen).forEach((x) => x.setAttribute('aria-pressed', x === b));
    on('[data-t]', (b) => { play('click'); UI.character(b.dataset.t); }); const at = $('.tabs [aria-pressed=true]', screen); at.parentNode.scrollLeft = at.offsetLeft - 60;
    on('[data-k]', (b) => { const k = b.dataset.k; if (b.matches('.kunci')) return lockInfo(k, b.dataset.v, b.textContent); L[k] = b.dataset.v || (k === 'wingColor' ? '' : null); press(`[data-k=${k}]`, b); if (k === 'face') T.emote(b.dataset.v, 2.5); else T.state.wave = 1.2; apply(); });
    on('[data-g]', (b) => { const free = !L.custom; L.gender = b.dataset.g; if (free) Object.assign(L, D.genders.find((g) => g[0] === L.gender)[2]); press('[data-g]', b); T.state.wave = 1.4; apply(); if (free) L.custom = false; });
    on('[data-preset]', (b) => { Object.assign(L, starts[+b.dataset.preset].look); T.state.wave = 1.4; apply(); });
    on('[data-set]', (b) => { const [g, i] = b.dataset.set.split(','); if (b.matches('.kunci')) return lockInfo('set', b.dataset.set, b.textContent); Object.assign(L, D.sets[g][1][i].look); T.state.collect = 0.9; apply(); });
    on('[data-random]', () => { const r = (l) => l[Math.floor(Math.random() * l.length)]; Object.assign(L, r(D.sets.flatMap(([, l], g) => l.filter((x, i) => P.ownsSet(g, i)))).look, { skin: r(D.skins)[1], hair: r(P.free(D.hairs).slice(1))[0], hairColor: r(D.hairColors)[1], antenna: r(D.antennas)[0], ears: r(D.ears)[0], clip: r(D.clips)[0], eye: r(D.eyes)[0], lash: r(D.lashes)[0], glasses: Math.random() < 0.25 ? r(D.glasses)[0] : 'none', wings: r(D.wings)[0], wingColor: Math.random() < 0.6 ? '' : r(D.wingColors)[1], staff: r(D.staffs)[0] }); T.state.collect = 0.9; apply(); });
  };
  // ---------- expressions during play ----------
  UI.emotes = () => {
    show('emotes', `<section class="panel emo" role="dialog" aria-label="Ekspresi"><header><div><small>Tunjukkan perasaanmu</small><h2>Ekspresi</h2></div>${closeBtn()}</header><div class="thumbs">${P.free(C.wardrobe.faces).map(([v, n]) => `<button data-v="${v}"><span>${E(n)}</span></button>`).join('')}</div></section>`, 'bare');
    $$('.thumbs button', screen).forEach((b) => { const k = document.createElement('canvas'); k.width = k.height = 120; k.getContext('2d').drawImage(C.avatar.thumb('face', b.dataset.v, C.save.look), 0, 0); b.prepend(k); b.onclick = () => { play('talk'); C.game.traveler.emote(b.dataset.v, 5); UI.close(); C.game.faceCamera(); }; });
  };

  // ---------- collection ----------
  UI.collection = (tab) => {
    tab = tab || 'badges'; const tabs = { badges: 'Lencana', journal: 'Jurnal', lore: 'Kisah Lumora' }; let body = '';
    if (tab === 'badges') body = `<div class="grid">${C.quests.map((q) => { const ok = P.isDone(q.id); return `<div class="badge ${ok ? 'ok' : ''}"><div class="medal">${icon(ok ? q.badge.icon : 'lock')}</div><b>${E(ok ? q.badge.name : 'Belum diraih')}</b><span>${E(q.title)}</span></div>`; }).join('')}${C.save.ended ? `<div class="badge ok"><div class="medal">${icon('orb')}</div><b>KEEP GROWING, KEEP BEING YOU</b><span>Akhir perjalanan</span></div>` : ''}</div>`;
    if (tab === 'journal') { const qs = C.quests.filter((q) => P.quest(q.id)); body = qs.length ? qs.map((q) => { const s = P.quest(q.id), c = q[C.save.age]; return `<details><summary>${E(q.title)}<span>${s.stage === 'done' ? 'Selesai' : 'Sedang berjalan'}</span></summary>${c.learn.map((l) => `<p><b>${E(l.h)}.</b> ${E(l.t)}</p>`).join('')}${q.ingat.map((x) => `<p class="lead">${E(x)}</p>`).join('')}${s.result ? `<p>${E(s.result)}</p>` : ''}${s.reflection ? `<p class="fb ok"><small>${E(c.reflect.q)}</small>${E(s.reflection)}</p>` : ''}</details>`; }).join('') : '<p class="empty">Jurnalmu masih kosong. Bicaralah dengan para peri di Padang Awal Mula untuk memulai.</p>'; }
    if (tab === 'lore') body = C.worlds.filter((w) => P.unlocked(w.id)).map((w) => `<h3>${E(w.nama)}</h3>${w.lore.map((l) => `<p>${E(l)}</p>`).join('')}`).join('');
    show('collection', `<section class="panel wide" role="dialog" aria-label="Koleksi"><header><div><small>${P.questsDone()} dari ${P.topicsTotal()} pelajaran selesai</small><h2>Collection</h2></div>${closeBtn()}</header>${xpBar()}<div class="tabs">${Object.entries(tabs).map(([k, v]) => `<button data-t="${k}" aria-pressed="${k === tab}">${v}</button>`).join('')}</div><div class="scroll">${body}</div></section>`, 'mid');
    $$('[data-t]', screen).forEach((b) => (b.onclick = () => { play('click'); UI.collection(b.dataset.t); }));
  };

  // ---------- settings ----------
  UI.settings = () => {
    const S = C.settings, seg = (k, v, list) => `<div class="seg">${list.map(([a, b]) => `<button data-k="${k}" data-v="${a}" aria-pressed="${v === a}">${b}</button>`).join('')}</div>`, range = (k, t, v, max) => `<label class="field">${t}<input type="range" min="0" max="${max || 1}" step="0.05" value="${v}" data-r="${k}"></label>`;
    const draft = Object.values(C.materi).filter((m) => !m.verified).length + C.quests.filter((q) => q.source.status !== 'verified').length;
    show('settings', `<section class="panel" role="dialog" aria-label="Pengaturan"><header><div><small>CIRCLO</small><h2>Settings</h2></div>${closeBtn()}</header><div class="scroll">
      ${range('music', 'Musik', S.music)}${range('sfx', 'Efek suara', S.sfx)}${range('sens', 'Kepekaan kamera', S.sens, 2)}
      <div class="field">Kualitas gambar${seg('quality', S.quality, [['low', 'Ringan'], ['medium', 'Sedang'], ['high', 'Tinggi']])}</div><div class="field">Tingkat materi${seg('age', C.save.age, [['young', '10–13 tahun'], ['teen', '14–18 tahun']])}</div>
      <div class="field">Pergantian musim${seg('season', S.autoSeason ? 'auto' : 'manual', [['auto', 'Otomatis'], ['manual', 'Manual']])}</div>
      <div class="field">Pergantian waktu${seg('time', S.autoTime ? 'auto' : 'manual', [['auto', 'Otomatis'], ['manual', 'Manual']])}</div><div class="field">Kelip dan Pucuk${seg('pals', S.pals ? 'on' : 'off', [['on', 'Menemani'], ['off', 'Istirahat']])}</div><div class="field">Panah navigasi${seg('panah', S.panah ? 'on' : 'off', [['on', 'Tampil'], ['off', 'Sembunyi']])}</div>
      <button class="btn" data-full>Layar penuh</button>${draft ? '<p class="hint">Versi prototipe. ' + draft + ' topik masih memakai materi draf karena booklet-nya belum tersedia.</p>' : ''}<p class="hint">Semua progres dan jurnal hanya tersimpan di perangkat ini.</p></div></section>`, 'mid');
    $$('[data-r]', screen).forEach((r) => (r.oninput = () => { S[r.dataset.r] = +r.value; C.audio.volumes(); C.persistSettings(); }));
    $$('.seg button', screen).forEach((b) => (b.onclick = () => { const k = b.dataset.k, v = b.dataset.v; play('click'); $$(`.seg [data-k=${k}]`, screen).forEach((x) => x.setAttribute('aria-pressed', x === b)); if (k === 'season') { S.autoSeason = v === 'auto'; C.persistSettings(); } else if (k === 'time') { S.autoTime = v === 'auto'; C.persistSettings(); } else if (k === 'pals' || k === 'panah') { S[k] = v === 'on'; C.persistSettings(); } else if (k === 'age') { C.save.age = v; if (C.save.started) C.persist(); } else if (S.quality !== v) { S.quality = v; C.persistSettings(); C.game.rebuild(); } }));
    $('[data-full]', screen).onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); };
  };

  // ---------- navigation ----------
  UI.back = () => {
    if (leave) return leave(); if (['talk', 'verse', 'reward', 'rare', 'card', 'menu', 'opening', null].includes(UI.open)) return;
    if (UI.open === 'new') C.game.traveler.setLook(C.save.look); play('close'); UI.close(); if (C.game.mode === 'menu') UI.menu();
  };
  UI.seasonIcon = () => { $('#season').innerHTML = icon(C.season(C.save.season).icon); };
  const go = { map: () => UI.map(), local: () => UI.localMap(), cari: () => UI.cari(), materi: () => UI.materi(), emotes: () => UI.emotes(), season: () => C.game.setSeason(other()), time: () => C.game.nextTime(), character: () => UI.character(), collection: () => UI.collection(), settings: () => UI.settings(), pause: () => UI.pause(), start: () => C.game.start(), continue: () => C.game.resume(), home: () => { UI.close(); C.game.toMenu(); } };
  document.addEventListener('click', (e) => {
    C.audio.start(); const g = e.target.closest('[data-go]'); if (g) { const k = g.dataset.go; play(['season', 'time', 'start', 'continue', 'home'].includes(k) ? 'click' : 'open'); g.blur(); return go[g.dataset.go](); }
    if (e.target.closest('[data-close]')) UI.back();
  });
})();
