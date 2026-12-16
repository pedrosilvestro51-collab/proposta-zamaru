/* Zamaru Confeitaria e Café: comportamento e motion.
   Lê tudo de js/dados.js. As partículas 3D vêm de js/cena3d.min.js (window.Zamaru3D).
   Sem GSAP, sem WebGL ou com "menos movimento", o site funciona parado. */
(() => {
  window.__zamaruOk = true;
  const D = window.ZAMARU;
  const Z = window.Zamaru3D || null;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const html = document.documentElement;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temGsap = !!(window.gsap && window.ScrollTrigger);
  const motion = temGsap && !reduz;
  const passaMouse = matchMedia('(hover: hover)').matches;
  const topo = () => $('#topo').offsetHeight;
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const dois = n => String(n).padStart(2, '0');

  if (!motion) html.classList.remove('js-motion', 'carregando');
  if (D.modoEstrutura) { document.body.classList.add('modo-estrutura'); $('#aviso').hidden = false; }

  /* ---------- Hora de Sorriso (America/Cuiaba), seja onde for que o cliente esteja ---------- */
  const fmtSorriso = (() => {
    try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Cuiaba', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }); } catch (e) { return null; }
  })();
  function agora() {
    if (!fmtSorriso) return new Date();
    const p = {};
    fmtSorriso.formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return new Date(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
  }

  /* ---------- WhatsApp ---------- */
  const wa = txt => `https://wa.me/${D.contato.whatsapp}?text=${encodeURIComponent(txt)}`;
  const msgs = {
    encomenda: 'Olá, Zamaru! Vim pelo site e quero fazer uma encomenda.',
    empresas: 'Olá, Zamaru! Vim pelo site e quero um orçamento de coffee break para empresa.',
    duvida: 'Olá, Zamaru! Vim pelo site e tenho uma dúvida.'
  };
  const liga = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
  $$('[data-wa]').forEach(a => { if (msgs[a.dataset.wa]) liga(a, wa(msgs[a.dataset.wa])); });

  /* ---------- Horário e selo "aberto agora" ---------- */
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const DIAS_T = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const min = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmtH = s => { const [h, m] = s.split(':'); return `${+h}h${m !== '00' ? m : ''}`; };

  function estado(t = agora()) {
    const d = t.getDay(), m = t.getHours() * 60 + t.getMinutes(), hoje = D.horario[d];
    if (hoje && m >= min(hoje.abre) && m < min(hoje.fecha)) return { aberto: true, txt: `Aberto agora · fecha às ${fmtH(hoje.fecha)}` };
    for (let i = 0; i < 8; i++) {
      const dd = (d + i) % 7, x = D.horario[dd];
      if (!x) continue;
      if (i === 0) { if (m < min(x.abre)) return { aberto: false, txt: `Fechado · abre hoje às ${fmtH(x.abre)}` }; continue; }
      return { aberto: false, txt: `Fechado · abre ${i === 1 ? 'amanhã' : DIAS[dd]} às ${fmtH(x.abre)}` };
    }
    return { aberto: false, txt: 'Fechado' };
  }
  function selo() {
    const e = estado(), s = $('#selo'), [l, ...x] = e.txt.split(' · ');
    s.innerHTML = `<span><span class="selo-l">${esc(l)}</span><span class="selo-x">${x.length ? ' · ' + esc(x.join(' · ')) : ''}</span></span>`;
    s.classList.toggle('aberto', e.aberto);
    $('#heroHoje').textContent = e.txt;
  }
  selo(); setInterval(selo, 60000);

  const ordemSemana = [1, 2, 3, 4, 5, 6, 0];
  const hojeIdx = agora().getDay();
  $('#tabHorario tbody').innerHTML = ordemSemana.map(d => {
    const x = D.horario[d];
    return `<tr${d === hojeIdx ? ' class="hoje"' : ''}><td>${DIAS_T[d]}${d === hojeIdx ? ' (hoje)' : ''}</td><td>${x ? `${fmtH(x.abre)} às ${fmtH(x.fecha)}` : 'Fechado'}</td></tr>`;
  }).join('');
  if (!D.horarioProvisorio) $('#horProv').remove();

  /* ---------- Contatos ---------- */
  const C = D.contato;
  const cidadeCurta = C.cidade.split(' - ')[0];
  $('#end1').textContent = C.endereco;
  $('#end2').textContent = `${C.bairro} · ${C.cidade}`;
  $('#heroEnd').textContent = `${C.endereco} · ${cidadeCurta}`;
  $('#tEnd').textContent = `${C.endereco} · ${cidadeCurta}`;
  $('#tWa').textContent = C.whatsappTexto;
  $('#tel').textContent = C.whatsappTexto;
  $('#estac').innerHTML = esc(C.estacionamento) + (C.provisorio ? ' <span class="conf">a confirmar</span>' : '');
  liga($('#rota'), C.rota);
  liga($('#verGoogle'), C.google);
  ['#heroInsta', '#visInsta'].forEach(s => { $(s).textContent = C.instagramArroba; });
  [['#rodInsta', C.instagram], ['#heroInsta', C.instagram], ['#visInsta', C.instagram], ['#rodFace', C.facebook]].forEach(([s, u]) => liga($(s), u));
  $('#rodEnd').textContent = `${C.endereco}, ${C.bairro}, ${C.cidade}`;
  const semana = D.horario[1];
  $('#rodHor').textContent = semana ? `Seg a sex, ${fmtH(semana.abre)} às ${fmtH(semana.fecha)}` : '';
  $('#anosCasa').dataset.rola = String(agora().getFullYear() - D.desde);

  /* ---------- Números que rolam ---------- */
  function rola(el, txt, ja = !motion) {
    txt = String(txt);
    if (el.dataset.forma !== txt.replace(/\d/g, '0')) {
      el.dataset.forma = txt.replace(/\d/g, '0');
      el.innerHTML = [...txt].map(ch => /\d/.test(ch)
        ? `<span class="rl" aria-hidden="true"><span class="rl-in">${'0123456789'.split('').map(d => `<span>${d}</span>`).join('')}</span></span>`
        : `<span class="rl-c" aria-hidden="true">${esc(ch)}</span>`).join('');
    }
    el.setAttribute('aria-label', txt);
    const cols = $$('.rl-in', el), digs = [...txt].filter(c => /\d/.test(c));
    cols.forEach((c, i) => {
      if (ja) c.style.transition = 'none';
      c.style.transitionDelay = ja ? '0s' : `${i * .08}s`;
      c.style.transform = `translateY(${-+digs[i] * 10}%)`;
      if (ja) { c.offsetHeight; c.style.transition = ''; }
    });
  }

  /* ---------- Abertura: baralho com os bolos de camadas da casa ---------- */
  const B = D.bolos || [];
  const N = B.length;
  const cena = $('#deckCena');
  cena.innerHTML = B.map((b, i) => `<figure class="carta" data-i="${i}"${i ? ' aria-hidden="true"' : ''}>
    <img src="${esc(b.foto)}" alt="${esc(b.alt)}" width="900" height="1072"${i > 1 ? ' loading="lazy"' : ''} decoding="async">
    ${b.camadas.length ? `<ul class="camadas" aria-label="Camadas do bolo ${esc(b.nome)}">${b.camadas.map(c => `<li class="camada" style="--y:${c.y}%;--x:${c.x || 30}%"><i></i><span>${esc(c.nome)}</span></li>`).join('')}</ul>` : ''}
    <figcaption class="carta-leg"><span class="carta-k">bolo ${dois(i + 1)} de ${dois(N)}</span><b>${esc(b.nome)}</b></figcaption>
  </figure>`).join('');
  const cartas = $$('.carta', cena);
  const fotos = cartas.map(c => $('img', c));
  const rotulos = cartas.map(c => $$('.camada', c));
  // estado do baralho: c = posição contínua da carta da frente; lab = quanto dos rótulos já entrou; ent = entrada de cada carta
  // k = carta que está "parada" na frente (as camadas dela é que aparecem); labEnt = rótulos da entrada
  const deck = { c: 0, k: 0, lab: motion ? 0 : 1, labEnt: motion ? 0 : 1, ent: cartas.map(() => (motion ? 0 : 1)) };
  let frenteAtual = -1;
  function pintaDeck() {
    const { c, lab, ent } = deck;
    const k = deck.k, frente = Math.round(c);
    cartas.forEach((el, i) => {
      const d = i - c, e = ent[i];
      let x = 0, y = 0, z = 0, ry = 0, rz = 0, s = 1, o = 1, sombra = 0;
      if (d < 0) {
        // a carta sai para a esquerda, girando como se fosse jogada na mesa
        const t = Math.min(1, -d);
        x = -66 * t; y = 8 * t; z = 140 * t; ry = 32 * t; rz = -11 * t; o = 1 - suave(.15, .8, t);
      } else {
        x = 7 * d; y = -4.6 * d; z = -110 * d; ry = -6 * d; rz = (i % 2 ? 2.6 : -1.8) * d; s = 1 - .045 * d;
        sombra = Math.min(.72, d * .3); o = 1 - suave(2.6, 3.4, d);
      }
      // entrada: cartas caem de baixo, uma a uma
      y += (1 - e) * 46; rz += (1 - e) * (i % 2 ? 9 : -7); o *= clamp(e * 1.6);
      el.style.transform = `translate3d(${x.toFixed(2)}%,${y.toFixed(2)}%,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      el.style.opacity = o.toFixed(3);
      el.style.setProperty('--sombra', sombra.toFixed(3));
      el.style.visibility = o < .005 ? 'hidden' : 'visible';
      // a foto da frente se aproxima devagar enquanto as camadas são marcadas
      const perto = d < 0 ? 1 : i === k ? lab : 0;
      fotos[i].style.transform = `scale(${(1.1 - .1 * perto).toFixed(4)})`;
      // rótulos das camadas: só na carta da frente, um depois do outro
      const p = i < k ? 1 : i === k ? lab : 0, n = rotulos[i].length;
      rotulos[i].forEach((r, j) => r.style.setProperty('--p', suave(j / (n + 1), (j + 2) / (n + 1), p).toFixed(3)));
    });
    if (frente !== frenteAtual) {
      frenteAtual = frente;
      $('#deckPos').textContent = `${dois(frente + 1)} / ${dois(N)}`;
      cartas.forEach((el, i) => el.toggleAttribute('aria-hidden', i !== frente));
    }
  }
  let pedidoDeck = false;
  const deckSujo = () => {
    if (pedidoDeck) return;
    pedidoDeck = true;
    requestAnimationFrame(() => { pedidoDeck = false; pintaDeck(); });
  };
  pintaDeck();
  // sem rolagem guiada, as setas trocam a carta direto
  const vaiDireto = k => { deck.c = deck.k = clamp(k, 0, N - 1); deck.lab = 1; pintaDeck(); };
  let irPara = vaiDireto;
  $('#deckAnt').addEventListener('click', () => irPara(Math.round(deck.c) - 1));
  $('#deckProx').addEventListener('click', () => irPara(Math.round(deck.c) + 1));

  /* ---------- Favoritos ---------- */
  $('#favGrade').innerHTML = (D.favoritos || []).map((f, i) => `<li class="fav" data-rev>
    <div class="fav-vis"><img src="${esc(f.foto)}" alt="${esc(f.alt || f.nome)}" loading="lazy" decoding="async" width="900" height="1124"></div>
    <span class="fav-n">${dois(i + 1)}</span>
    <div class="fav-rod"><h3>${esc(f.nome)}</h3><div class="fav-linha"><span class="fav-nota">${esc(f.nota || '')}</span><span class="fav-p">${f.preco ? esc(f.preco) : 'preço a confirmar'}</span></div></div>
    <i class="canto c1"></i><i class="canto c2"></i><i class="canto c3"></i><i class="canto c4"></i>
  </li>`).join('');

  /* ---------- Galeria do salão ---------- */
  $('#galeria').innerHTML = (D.galeria || []).map(g => `<figure class="gal" data-rev><img src="${esc(g.foto)}" alt="${esc(g.alt)}" loading="lazy" decoding="async"><figcaption>${esc(g.legenda)}</figcaption></figure>`).join('');

  /* ---------- Vitrine ---------- */
  let cat = 0, item = -1;
  const abas = $('#abas'), lista = $('#itens'), palco = $('#palco'), palcoFoto = $('#palcoFoto');
  abas.innerHTML = D.cardapio.map((c, i) => `<button class="aba" type="button" role="tab" id="aba-${i}" aria-controls="itens" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.cat)}</button>`).join('');
  function mostraCat(i, foca) {
    cat = i;
    $$('.aba').forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    if (foca) $(`#aba-${i}`).focus();
    lista.setAttribute('aria-labelledby', `aba-${i}`);
    lista.innerHTML = D.cardapio[i].itens.map((it, j) => `<li><button type="button" class="item" data-j="${j}">
      <span class="item-nome">${esc(it.nome)}</span>
      <span class="item-preco">${it.preco ? esc(it.preco) : 'preço a confirmar'}</span>
      ${it.famoso || it.provisorio ? `<span class="item-tag">${it.famoso ? '<span class="famoso">os famosos</span>' : ''}${it.provisorio ? '<span class="conf">a confirmar</span>' : ''}</span>` : ''}
    </button></li>`).join('');
    item = -1;
    mostraItem(0);
  }
  function mostraItem(j) {
    if (j === item) return;
    item = j;
    const c = D.cardapio[cat], it = c.itens[j];
    $$('.item', lista).forEach((b, k) => b.classList.toggle('on', k === j));
    $('#palcoNome').textContent = it.nome;
    $('#palcoDesc').textContent = it.desc;
    $('#palcoPreco').textContent = it.preco || 'Preço a confirmar';
    $('#palcoFamoso').hidden = !it.famoso;
    $('#palcoIcone').setAttribute('href', `#ic-${c.icone}`);
    palco.classList.toggle('sem-foto', !it.foto);
    if (it.foto) { palcoFoto.src = it.foto; palcoFoto.alt = `Foto: ${it.nome}`; } else { palcoFoto.removeAttribute('src'); palcoFoto.alt = ''; }
    liga($('#palcoBtn'), wa(`Olá, Zamaru! Vim pelo site e quero encomendar: ${it.nome}.`));
    if (motion) {
      gsap.fromTo(it.foto ? palcoFoto : '#palcoSem .icone', { scale: 1.12, opacity: 0, rotation: it.foto ? 0 : -14 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.1, ease: 'expo.out', overwrite: true });
      gsap.fromTo('.palco-txt > :not([hidden])', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .05, ease: 'power3.out', overwrite: true });
    }
  }
  abas.addEventListener('click', e => { const b = e.target.closest('.aba'); if (b) mostraCat(+b.id.slice(4)); });
  abas.addEventListener('keydown', e => {
    const n = D.cardapio.length;
    if (e.key === 'ArrowRight') { e.preventDefault(); mostraCat((cat + 1) % n, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostraCat((cat - 1 + n) % n, true); }
  });
  const escolhe = e => { const b = e.target.closest('.item'); if (b) mostraItem(+b.dataset.j); };
  lista.addEventListener('click', escolhe);
  lista.addEventListener('focusin', escolhe);
  if (passaMouse) lista.addEventListener('mouseover', escolhe);
  mostraCat(0);

  /* ---------- Comanda de encomenda + ticket impresso ---------- */
  const E = D.encomenda, form = $('#comanda');
  $('#tipos').innerHTML = E.tipos.map((t, i) => `<label><input type="radio" name="tipo" value="${esc(t)}"${i === 0 ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('');
  $('#sabor').innerHTML = E.sabores.map(s => `<option>${esc(s)}</option>`).join('');
  $('#hora').innerHTML = E.horas.map(h => `<option>${h}</option>`).join('');
  const iso = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
  const hoje = agora();
  const primeira = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + E.prazoDias);
  for (let i = 0; i < 7 && !D.horario[primeira.getDay()]; i++) primeira.setDate(primeira.getDate() + 1);
  $('#data').min = iso(primeira);
  $('#data').value = iso(primeira);
  $('#prazo').innerHTML = `Encomendas com pelo menos ${E.prazoDias} dias de antecedência.` + (E.provisorio ? ' <span class="conf">regra a confirmar</span>' : '');

  const pessoas = $('#pessoas');
  const nPessoas = () => Math.min(500, Math.max(1, parseInt(pessoas.value, 10) || 1));
  const kgTxt = kg => `${kg.toLocaleString('pt-BR')} kg`;
  function calculo() {
    const tipo = form.tipo.value, n = nPessoas();
    const kg = Math.max(.5, Math.round(n * E.gramasBoloPorPessoa / 500) / 2);
    const sal = Math.ceil(n * E.salgadosPorPessoa / 10) * 10;
    if (tipo === 'Bolo inteiro') return { curto: `cerca de ${kgTxt(kg)} de bolo`, n };
    if (tipo === 'Torta') return { curto: `cerca de ${kgTxt(kg)} de torta`, n };
    if (tipo === 'Salgados') return { curto: `cerca de ${sal} salgados`, n };
    return { curto: `kit para ${n} pessoas`, n };
  }
  const dataTxt = v => {
    if (!v) return '';
    const [y, m, d] = v.split('-').map(Number), dt = new Date(y, m - 1, d);
    return `${DIAS[dt.getDay()]}, ${dois(d)}/${dois(m)}`;
  };
  const temSabor = () => ['Bolo inteiro', 'Torta'].includes(form.tipo.value);
  function mensagem() {
    const tipo = form.tipo.value, c = calculo();
    const l = ['Olá, Zamaru! Vim pelo site e quero fazer uma encomenda.',
      `• Pedido: ${tipo}${temSabor() ? `, sabor ${$('#sabor').value}` : ''}`,
      `• Para: ${c.n} pessoas (${c.curto})`,
      `• Retirada: ${dataTxt($('#data').value)}, às ${$('#hora').value}`];
    const nome = $('#nome').value.trim(), obs = $('#obs').value.trim();
    if (nome) l.push(`• Nome: ${nome}`);
    if (obs) l.push(`• Observações: ${obs}`);
    return l.join('\n');
  }
  const hash = s => { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  let linhasAntes = {};
  function ticket() {
    const c = calculo(), nome = $('#nome').value.trim(), obs = $('#obs').value.trim();
    const linhas = [
      ['Pedido', form.tipo.value],
      temSabor() && ['Sabor', $('#sabor').value],
      ['Pessoas', String(c.n)],
      ['Estimativa', c.curto.replace(/^cerca de /, '~')],
      ['Retirada', `${dataTxt($('#data').value)} · ${$('#hora').value}`],
      ['Nome', nome || '—'],
      obs && ['Obs.', obs]
    ].filter(Boolean);
    $('#tLinhas').innerHTML = linhas.map(([k, v]) => `<div${linhasAntes[k] !== undefined && linhasAntes[k] !== v ? ' class="novo"' : ''}><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    linhasAntes = Object.fromEntries(linhas);
    // código de barras e número saem da própria mensagem: mudou o pedido, mudam as barras
    let h = hash(mensagem()), x = 0, svg = '';
    const pr = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    while (x < 236) { const w = 1 + Math.floor(pr() * 3.2); svg += `<rect x="${x}" y="0" width="${w}" height="44"/>`; x += w + 1 + Math.floor(pr() * 2.6); }
    $('#tBarras').innerHTML = svg;
    $('#tCod').textContent = `RASCUNHO ${String(hash(mensagem()) % 100000).padStart(5, '0')}`;
  }
  let alimenta = null, impresso = false;
  function atualiza() {
    const c = calculo();
    $('label[for="sabor"]').hidden = !temSabor();
    $('#calc').innerHTML = `<b>${esc(c.curto)}</b>para ${c.n} pessoas${E.provisorio ? ' <span class="conf">porção a confirmar</span>' : ''}`;
    liga($('#enviar'), wa(mensagem()));
    $('#erro').textContent = '';
    ticket();
    if (motion && impresso) {
      // a impressora "puxa" o papel a cada mudança
      clearTimeout(alimenta);
      alimenta = setTimeout(() => gsap.fromTo('#ticket', { y: -14 }, { y: 0, duration: .32, ease: 'steps(4)', overwrite: true }), 60);
    }
  }
  form.addEventListener('input', atualiza);
  form.addEventListener('change', atualiza);
  form.addEventListener('submit', e => e.preventDefault());
  $$('.passo-num button').forEach(b => b.addEventListener('click', () => { pessoas.value = Math.min(500, Math.max(1, nPessoas() + +b.dataset.d)); atualiza(); }));
  $('#enviar').addEventListener('click', e => {
    const erro = $('#erro');
    if (!$('#nome').value.trim()) { e.preventDefault(); erro.textContent = 'Escreva seu nome para a gente saber de quem é a comanda.'; $('#nome').focus(); return; }
    if ($('#data').value < $('#data').min) { e.preventDefault(); erro.textContent = `A primeira data disponível é ${dataTxt($('#data').min)}.`; $('#data').focus(); }
  });
  atualiza();

  /* ---------- Kits para empresas ---------- */
  $('#kits').innerHTML = D.kits.map(k => `<div class="kit" data-rev>
    <h3>${esc(k.nome)}</h3><span class="kit-pessoas">${esc(k.pessoas)}</span>
    <ul>${k.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <a class="btn btn-e" href="${esc(wa(`Olá, Zamaru! Vim pelo site e quero um orçamento do ${k.nome} (${k.pessoas}).`))}" target="_blank" rel="noopener">Pedir orçamento</a>
  </div>`).join('');

  /* ---------- Contagem para o sábado (números que rolam) ---------- */
  const sab = D.horario[6];
  let contagemViva = !motion;
  if (!D.festivalSabado.ativo || !sab) $('#sabado').remove();
  else {
    const box = $('#contagem');
    const monta = () => { box.innerHTML = `<div><strong id="cD"></strong><span id="lD"></span></div><div><strong id="cH"></strong><span id="lH"></span></div><div><strong id="cM"></strong><span id="lM"></span></div><p id="cP"></p>`; };
    const conta = () => {
      const t = agora();
      const alvo = new Date(t.getFullYear(), t.getMonth(), t.getDate() + ((6 - t.getDay() + 7) % 7));
      const [ah, am] = sab.abre.split(':').map(Number), [fh, fm] = sab.fecha.split(':').map(Number);
      alvo.setHours(ah, am, 0, 0);
      const fim = new Date(alvo); fim.setHours(fh, fm, 0, 0);
      if (t >= alvo && t < fim) { box.innerHTML = `<div style="grid-column:1/-1"><strong>É hoje</strong><span>vitrine cheia até as ${fmtH(sab.fecha)}</span></div>`; return; }
      if (t >= fim) alvo.setDate(alvo.getDate() + 7);
      if (!$('#cD')) monta();
      const ms = alvo - t, d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      const vivo = contagemViva;
      rola($('#cD'), vivo ? d : 0, !vivo); rola($('#cH'), vivo ? dois(h) : '00', !vivo); rola($('#cM'), vivo ? dois(m) : '00', !vivo);
      $('#lD').textContent = d === 1 ? 'dia' : 'dias';
      $('#lH').textContent = h === 1 ? 'hora' : 'horas';
      $('#lM').textContent = m === 1 ? 'minuto' : 'minutos';
      $('#cP').textContent = `para o próximo sábado, às ${fmtH(sab.abre)}`;
      box.setAttribute('aria-label', `Faltam ${d} dias, ${h} horas e ${m} minutos para o próximo sábado, às ${fmtH(sab.abre)}`);
    };
    conta(); setInterval(conta, 30000);
    window.__contaSabado = () => { contagemViva = true; conta(); };
  }

  /* ---------- Avaliações ---------- */
  const A = D.avaliacoes;
  $('#avalLista').innerHTML = A.lista.length
    ? A.lista.slice(0, 4).map(r => `<figure class="aval real" data-rev><blockquote>${esc(r.texto)}</blockquote><figcaption><b>${esc(r.nome)}</b> · ${esc(r.data)}</figcaption></figure>`).join('')
    : (D.modoEstrutura ? Array.from({ length: 4 }, () => `<div class="aval" data-rev><p>Aqui entra uma avaliação real do Google, com nome e data.</p><span><span class="conf">a confirmar</span></span></div>`).join('') : '');
  $$('[data-rola]').forEach(el => rola(el, motion ? el.dataset.rola.replace(/\d/g, '0') : el.dataset.rola, true));

  /* ---------- Relógio de 24 horas ---------- */
  const dial = $('#dial');
  const ang = horas => horas / 24 * Math.PI * 2;
  const pt = (a, r) => [Math.sin(a) * r, -Math.cos(a) * r].map(v => v.toFixed(1));
  (() => {
    let s = '<circle class="d-fundo" r="290"/>';
    for (let i = 0; i < 96; i++) {
      const a = ang(i / 4), hora = i % 4 === 0;
      const [x1, y1] = pt(a, hora ? 248 : 262), [x2, y2] = pt(a, 276);
      s += `<line class="d-risco${hora ? ' h' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
    for (let h = 0; h < 24; h += 2) { const [x, y] = pt(ang(h), 214); s += `<text class="d-num" x="${x}" y="${y}">${h}</text>`; }
    s += '<circle class="d-arco-fundo" r="178"/>';
    const x = D.horario[hojeIdx];
    if (x) {
      const a0 = ang(min(x.abre) / 60), a1 = ang(min(x.fecha) / 60), [x0, y0] = pt(a0, 178), [x1, y1] = pt(a1, 178);
      s += `<path class="d-arco" id="dArco" d="M${x0} ${y0}A178 178 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}"/>`;
    }
    s += '<g class="d-agora" id="dAgora"><line x1="0" y1="-158" x2="0" y2="-252"/><circle cx="0" cy="-252" r="9"/></g>';
    dial.innerHTML = s;
    $('#relogioLeg').textContent = x ? `Aberto hoje das ${fmtH(x.abre)} às ${fmtH(x.fecha)} · horário de Sorriso` : 'Hoje a Zamaru está fechada';
  })();
  const ponteiro = () => { const t = agora(), h = t.getHours() + t.getMinutes() / 60; $('#dAgora').setAttribute('transform', `rotate(${(h / 24 * 360).toFixed(2)})`); };
  ponteiro(); setInterval(ponteiro, 30000);

  /* ---------- Perguntas ---------- */
  $('#faqLista').innerHTML = D.faq.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}${f.provisorio ? ' <span class="conf">a confirmar</span>' : ''}</p></details>`).join('');

  /* ---------- Cabeçalho muda de tema conforme a seção embaixo dele ---------- */
  const cab = $('#topo');
  let pedido = false;
  const temaCab = () => {
    pedido = false;
    const el = document.elementFromPoint(innerWidth / 2, topo() + 2);
    const sec = el && el.closest('[data-tema]:not(.topo)');
    const tema = sec ? sec.dataset.tema : 'escuro';
    if (cab.dataset.tema !== tema) cab.dataset.tema = tema;
  };
  addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(temaCab); } }, { passive: true });
  temaCab();

  /* ---------- Menu do celular ---------- */
  let lenis = null;
  const botaoMenu = $('#abreMenu');
  const fechaMenu = () => { document.body.classList.remove('menu-aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); };
  botaoMenu.addEventListener('click', () => {
    const abre = !document.body.classList.contains('menu-aberto');
    document.body.classList.toggle('menu-aberto', abre);
    botaoMenu.setAttribute('aria-expanded', String(abre));
    if (lenis) abre ? lenis.stop() : lenis.start();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechaMenu(); });

  /* ---------- Links internos ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) { e.preventDefault(); return; }
    const alvo = document.querySelector(id);
    if (!alvo) return;
    e.preventDefault();
    fechaMenu();
    if (lenis) lenis.scrollTo(alvo, { offset: -topo() });
    else alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
  });

  if (!motion) {
    if (Z) Z.heroEntrar();
    return;
  }

  /* =================== MOTION =================== */
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    // lagSmoothing(0) só depois da abertura: se o 3D travar a tela ao carregar, a abertura espera em vez de pular
    lenis.stop();
  }

  /* O logo vira desenho: copia o traço do símbolo para dentro do SVG, para poder riscar o contorno */
  const tracoLogo = (() => {
    const d = $('#logo-script path').getAttribute('d');
    return svg => {
      svg.innerHTML = `<path class="lg-traco" d="${d}" fill="currentColor" fill-opacity="0" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`
        + `<text class="logo-txt" x="524" y="438" textLength="405" lengthAdjust="spacingAndGlyphs">confeitaria e café</text>`;
      const p = $('.lg-traco', svg), L = p.getTotalLength();
      gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
      gsap.set($('.logo-txt', svg), { opacity: 0, y: 24 });
      return (dur = 1.6) => gsap.timeline()
        .to(p, { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' })
        .to(p, { fillOpacity: 1, strokeOpacity: 0, duration: .55, ease: 'power1.out' }, `-=${dur * .28}`)
        .to($('.logo-txt', svg), { opacity: 1, y: 0, duration: .7, ease: 'expo.out' }, '-=.45');
    };
  })();

  /* Palavras dos títulos sobem de dentro de uma máscara */
  function separa(el) {
    const anda = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.append(' '); return; }
          const o = document.createElement('span'), i = document.createElement('span');
          o.className = 'pm'; i.className = 'pm-i'; i.textContent = p; o.append(i); frag.append(o);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains('conf')) anda(c);
    });
    anda(el);
    return $$('.pm-i', el);
  }
  $$('[data-split]').forEach(h => {
    const p = separa(h);
    gsap.set(p, { yPercent: 108 });
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => gsap.to(p, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: .06 }) });
  });

  /* Estado inicial da abertura (escondido atrás da tela de carregamento) */
  const linhasTit = $$('.hero-tit .lin > span');
  gsap.set(linhasTit, { yPercent: 110 });
  gsap.set('[data-entra]', { y: 22, opacity: 0 });
  gsap.set('.marca, .topo-dir, .menu a', { y: -14, opacity: 0 });

  function entradaHero() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.marca, .topo-dir, .menu a', { y: 0, opacity: 1, duration: .9, stagger: .05, clearProps: 'transform,opacity' }, 0)
      .to(linhasTit, { yPercent: 0, duration: 1.3, stagger: .1 }, .05)
      .to('[data-entra]', { y: 0, opacity: 1, duration: 1, stagger: .08 }, .45);
    // as cartas caem no baralho, da última para a da frente
    cartas.forEach((_, i) => {
      const o = { e: 0 };
      tl.to(o, { e: 1, duration: 1.25, ease: 'expo.out', onUpdate: () => { deck.ent[i] = o.e; deckSujo(); } }, .2 + (N - 1 - i) * .11);
    });
    const l = { v: 0 };
    tl.to(l, { v: 1, duration: 1.3, ease: 'power2.out', onUpdate: () => { deck.labEnt = l.v; if (deck.k === 0) deck.lab = l.v; deckSujo(); } }, .2 + N * .11 + .35);
    if (Z) Z.heroEntrar();
  }

  /* Tela de carregamento: o primeiro bolo do dia se monta camada por camada,
     o café fumega ao lado e o logo da casa se escreve enquanto o contador vai a 100 */
  const vapores = [];
  function soltaVapor(cena) {
    gsap.set($('.pc-vapor', cena), { opacity: 1 });
    $$('.pc-vapor path', cena).forEach((p, i) => {
      const L = p.getTotalLength(), seg = L * .5;
      gsap.set(p, { strokeDasharray: `${seg} ${L * 1.2}`, strokeDashoffset: seg });
      vapores.push(gsap.to(p, { strokeDashoffset: -L, duration: 2.1 + i * .25, ease: 'none', repeat: -1, delay: i * .55 }));
    });
  }

  function montaAbertura(desenhaLogo) {
    const cena = $('#preCena'), tl = gsap.timeline();
    if (!cena) return tl.add(desenhaLogo(1.7));
    const camadas = $$('.pc-camada', cena), cob = $('.pc-cobertura', cena);
    gsap.set([...camadas, cob], { transformOrigin: '50% 100%' });
    // cada camada cai no lugar e amassa um pouco ao assentar
    const cai = (el, t, alto, aperto) => {
      tl.fromTo(el, { y: -alto }, { y: 0, duration: .34, ease: 'power2.in' }, t)
        .fromTo(el, { opacity: 0 }, { opacity: 1, duration: .12, ease: 'none' }, t)
        .fromTo(el, { scaleY: aperto, scaleX: 1 + (1 - aperto) * .35 },
          { scaleY: 1, scaleX: 1, duration: .62, ease: 'elastic.out(1, .42)', immediateRender: false }, t + .34);
    };
    tl.fromTo($('.pc-mesa', cena), { opacity: 0 }, { opacity: 1, duration: .6, ease: 'power1.out' }, 0)
      .fromTo($('.pc-prato', cena), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out' }, .05)
      .fromTo($('.pc-xicara', cena), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out' }, .18);
    camadas.forEach((el, i) => cai(el, .32 + i * .17, 130 + i * 8, .84));
    const tCob = .32 + camadas.length * .17 + .02;
    cai(cob, tCob, 110, .9);
    tl.fromTo($$('.pc-conf > g', cena), { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2.4)', stagger: .04, transformOrigin: '50% 100%' }, tCob + .3)
      .fromTo($$('.pc-grao > g', cena), { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: .55, ease: 'bounce.out', stagger: .08 }, tCob + .5)
      .call(() => soltaVapor(cena), null, .75)
      .add(desenhaLogo(1.1), tCob + .1);
    return tl;
  }

  (async () => {
    const pre = $('#pre'), num = $('#preNum'), barra = $('#preBarra');
    let visto = null;
    try { visto = sessionStorage.getItem('zamaru-visto'); } catch (e) { /* armazenamento bloqueado */ }
    const desenhaPre = tracoLogo($('#preLogo'));
    gsap.set('#preLogo', { opacity: 1 });
    const abre = montaAbertura(desenhaPre);
    if (visto) abre.timeScale(2.2);
    // um toque na tela acelera a abertura
    pre.addEventListener('pointerdown', () => abre.timeScale(5), { once: true });
    const c = { v: 0 };
    const pinta = () => { num.textContent = String(Math.round(c.v)).padStart(3, '0'); barra.style.transform = `scaleX(${c.v / 100})`; };
    gsap.to(c, { v: 86, duration: abre.duration() / abre.timeScale() * .9, ease: 'power1.out', onUpdate: pinta });
    await Promise.all([
      Promise.race([Z ? Z.pronto : null, espera(4200)]),
      Promise.race([document.fonts ? document.fonts.ready : null, espera(2500)]),
      Promise.race([new Promise(r => abre.eventCallback('onComplete', r)), espera(4600)])
    ]);
    await new Promise(r => gsap.to(c, { v: 100, duration: .35, ease: 'power1.inOut', overwrite: true, onUpdate: pinta, onComplete: r }));
    try { sessionStorage.setItem('zamaru-visto', '1'); } catch (e) { /* modo privado */ }
    // a cortina sobe e o conteúdo dela fica um pouco para trás
    gsap.to('#preIn', { yPercent: 38, opacity: .3, duration: 1.05, ease: 'expo.inOut' });
    gsap.to(pre, {
      yPercent: -100, duration: 1.05, ease: 'expo.inOut',
      onComplete: () => {
        vapores.forEach(t => t.kill());
        if (lenis) gsap.ticker.lagSmoothing(0);
        html.classList.remove('carregando'); gsap.set(pre, { clearProps: 'all' }); lenis && lenis.start(); ScrollTrigger.refresh();
      }
    });
    gsap.delayedCall(.45, entradaHero);
  })();

  const mm = gsap.matchMedia();

  /* 1. Abertura fixa: cada bolo mostra as camadas e sai do baralho para o próximo (o momento uau) */
  mm.add({ grande: '(min-width: 861px)', pequeno: '(max-width: 860px)' }, ctx => {
    const { grande } = ctx.conditions;
    const prox = { t: 0 };
    const aplica = () => {
      const t = prox.t, k = Math.min(N - 1, Math.floor(t)), f = t - k;
      // em cada trecho: primeiro as camadas entram, depois a carta sai
      deck.k = k;
      deck.lab = k > 0 ? clamp(f / .42) : deck.labEnt;
      deck.c = k >= N - 1 ? N - 1 : k + suave(.58, 1, f);
      deckSujo();
    };
    const tw = gsap.to(prox, {
      t: N, ease: 'none', onUpdate: aplica,
      scrollTrigger: {
        trigger: '.hero', start: () => `top ${topo()}px`, end: grande ? '+=280%' : '+=220%',
        pin: true, anticipatePin: 1, invalidateOnRefresh: true, scrub: .7,
        onUpdate: s => { if (Z) Z.heroProgresso(s.progress); }
      }
    });
    const st = tw.scrollTrigger;
    // as setas levam a rolagem até o bolo pedido
    irPara = k => {
      k = clamp(k, 0, N - 1);
      const y = st.start + (st.end - st.start) * ((k + .5) / N);
      if (lenis) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: 'smooth' });
    };
    gsap.to('.hero-dica', { opacity: 0, scrollTrigger: { trigger: '.hero', start: () => `top ${topo()}px`, end: '+=20%', scrub: true } });
    return () => { irPara = vaiDireto; };
  });

  /* Luz quente segue o ponteiro; o baralho inclina na direção dele */
  if (passaMouse) {
    const lx = gsap.quickTo('.hero-luz', 'x', { duration: 1.4, ease: 'power3.out' });
    const ly = gsap.quickTo('.hero-luz', 'y', { duration: 1.4, ease: 'power3.out' });
    const ry = gsap.quickTo(cena, 'rotationY', { duration: 1.1, ease: 'power3.out' });
    const rx = gsap.quickTo(cena, 'rotationX', { duration: 1.1, ease: 'power3.out' });
    const hero = $('.hero');
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      lx(e.clientX - r.left); ly(e.clientY - r.top);
      const c = cena.getBoundingClientRect();
      ry(clamp((e.clientX - (c.left + c.width / 2)) / innerWidth, -.5, .5) * 22);
      rx(-clamp((e.clientY - (c.top + c.height / 2)) / innerHeight, -.5, .5) * 14);
    });
    hero.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }

  /* Botão fixo do WhatsApp some enquanto a abertura (que já tem o botão) está na tela */
  ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: s => document.body.classList.toggle('na-abertura', s.isActive) });

  /* 2. Faixa inclina com a velocidade da rolagem */
  if (lenis) {
    const inclina = gsap.quickTo('.faixa-inclina', 'skewX', { duration: .5, ease: 'power3.out' });
    lenis.on('scroll', ({ velocity }) => inclina(gsap.utils.clamp(-12, 12, -velocity * .35)));
  }

  /* 3. Favoritos: o confeito da espiral se desenha; as fotos sobem com parallax; cartões inclinam */
  const esp = $('#espiral');
  if (esp) {
    const L = esp.getTotalLength();
    gsap.set(esp, { strokeDasharray: L, strokeDashoffset: L });
    gsap.to(esp, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.favoritos', start: 'top 85%', end: 'bottom 40%', scrub: 1 } });
  }
  $$('.fav-vis img').forEach((img, i) => gsap.fromTo(img, { yPercent: -3 - i % 2 * 2 }, { yPercent: 3 + i % 2 * 2, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  if (passaMouse) {
    $$('.fav').forEach(card => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: .8, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: .8, ease: 'power3.out' });
      card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 14); rx(-((e.clientY - r.top) / r.height - .5) * 10); });
      card.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  /* 4. Fachada sai de uma cortina e desliza devagar dentro do arco */
  $$('.cortina').forEach(c => {
    gsap.set(c, { scaleY: 1 });
    gsap.to(c, { scaleY: 0, duration: 1.2, ease: 'expo.inOut', scrollTrigger: { trigger: c.parentElement, start: 'top 80%', once: true } });
  });
  gsap.fromTo('.arco-foto img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.arco', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* 5. Processo: trilho horizontal no computador, cartões giram em 3D ao entrar */
  mm.add('(min-width: 861px) and (min-height: 700px)', () => {
    const sec = $('#processo'), trilho = $('#trilho');
    sec.classList.add('pinado');
    const dist = () => Math.max(0, trilho.scrollWidth - document.documentElement.clientWidth);
    if (sec.offsetHeight > innerHeight - topo() || dist() < 40) { sec.classList.remove('pinado'); return; }
    const anda = gsap.to(trilho, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: () => `top ${topo()}px`, end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true }
    });
    $$('.passo', trilho).forEach(p => gsap.fromTo(p, { rotationY: -32, opacity: .35, z: -80 }, {
      rotationY: 0, opacity: 1, z: 0, ease: 'none',
      scrollTrigger: { trigger: p, containerAnimation: anda, start: 'left 95%', end: 'left 55%', scrub: true }
    }));
    return () => sec.classList.remove('pinado');
  });

  /* 7. Salão: a foto desliza por trás; grãos, raspas e açúcar sobem com a rolagem */
  gsap.fromTo('.salao-fundo', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.salao-palco', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: '.salao-palco', start: 'top bottom', end: 'bottom top', onUpdate: s => { if (Z) Z.salao(s.progress); } });
  $$('.gal img').forEach(img => gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center center', scrub: true } }));

  /* 8. Impressora: o ticket sai da fenda em passos, como papel térmico */
  gsap.set('#ticket', { yPercent: -101 });
  ScrollTrigger.create({
    trigger: '.impressora', start: 'top 75%', once: true,
    onEnter: () => gsap.to('#ticket', { yPercent: 0, duration: 2, ease: 'steps(16)', onComplete: () => { impresso = true; } })
  });

  /* 10. Sábado e 11. avaliações: números rolam ao aparecer */
  if (window.__contaSabado) ScrollTrigger.create({ trigger: '#contagem', start: 'top 85%', once: true, onEnter: window.__contaSabado });
  $$('[data-rola]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => rola(el, el.dataset.rola, false) }));

  /* 12. Relógio entra girando; o arco do horário se desenha; a placa da casa fica no centro */
  gsap.fromTo('.relogio-disco', { rotation: -100, scale: .82, opacity: 0 }, { rotation: 0, scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.relogio', start: 'top 95%', end: 'top 35%', scrub: 1 } });
  const arco = $('#dArco');
  if (arco) {
    const L = arco.getTotalLength();
    gsap.set(arco, { strokeDasharray: L, strokeDashoffset: L });
    gsap.to(arco, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.relogio', start: 'top 70%', end: 'top 25%', scrub: 1 } });
  }

  /* 14. Rodapé: a assinatura da Zamaru se desenha de novo */
  const desenhaRod = tracoLogo($('#rodLogo'));
  ScrollTrigger.create({ trigger: '#rodLogo', start: 'top 92%', once: true, onEnter: () => desenhaRod(2) });

  /* Revelações discretas */
  ScrollTrigger.batch('[data-rev]', {
    start: 'top 90%', once: true,
    onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08, overwrite: 'auto' })
  });

  /* Reajusta depois que as fontes chegam (mudam a altura do texto) */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
