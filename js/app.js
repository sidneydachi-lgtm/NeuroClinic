// NeuroClinic — app
(function () {
  'use strict';

  const app = document.getElementById('app');
  const tituloEl = document.getElementById('titulo');
  const voltarEl = document.getElementById('voltar');
  const P = window.PROTOCOLOS;
  const E = window.ESCALAS;
  const EX = window.EXAME;
  const yt = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
  const figuraHTML = (id) => {
    const f = (window.FIGURAS || {})[id]; if (!f) return '';
    return `<details class="fig"><summary>🖼️ ${esc(window.FIGURAS_TIT[id])}</summary><div class="figura">${f.svg}</div><p class="dica">${esc(f.leg)}</p></details>`;
  };

  // ---------- utilidades ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const fmt = (n, d = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
  const store = {
    get(k, def) { try { const v = localStorage.getItem('neuro:' + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem('neuro:' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  };

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2600);
  }

  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = texto; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* */ }
      ta.remove(); return ok;
    }
  }

  function setTopo(titulo, aba, comVoltar) {
    tituloEl.textContent = titulo;
    voltarEl.hidden = !comVoltar;
    document.querySelectorAll('.abas a').forEach((a) => a.classList.toggle('ativa', a.dataset.aba === aba));
    window.scrollTo(0, 0);
  }
  voltarEl.addEventListener('click', () => { if (history.length > 1) history.back(); else location.hash = '#/'; });

  // ---------- busca ----------
  function buscar(q) {
    const n = norm(q.trim());
    if (!n) return [];
    const res = [];
    P.forEach((p) => {
      const alvo = [p.nome, ...(p.siglas || [])].map(norm);
      const exato = alvo.some((a) => a === n);
      if (exato || alvo.some((a) => a.includes(n))) res.push({ tipo: 'p', item: p, peso: exato ? 0 : 1 });
    });
    E.forEach((e) => {
      const alvo = [e.nome, ...(e.siglas || [])].map(norm);
      const exato = alvo.some((a) => a === n);
      if (exato || alvo.some((a) => a.includes(n))) res.push({ tipo: 'e', item: e, peso: exato ? 0 : 2 });
    });
    if (n.length >= 3 && ['mapa', 'territorio', 'territorios', 'acm', 'aca', 'acp', 'wallenberg', 'lacunar', 'sindrome', 'weber', 'topografia', 'localizar', 'broca', 'wernicke', 'capsula', 'talamo', 'putamen', 'ponte', 'bulbo', 'mesencefalo', 'foville', 'locked', 'parinaud', 'gerstmann', 'negligencia', 'cerebelo', 'corte', 'm1', 'm2', 'm3', 'm4', 'segmento', 'trombectomia', 'lenticulo', 'carotida', 'vaso', 'willis', 'poligono', 'basilar', 'vertebral', 'pica', 'aica', 'comunicante', 'aneurisma'].some((t) => t.startsWith(n) || n.startsWith(t))) res.push({ tipo: 'm', peso: 0 });
    return res.sort((a, b) => a.peso - b.peso);
  }

  // ---------- telas ----------
  function telaInicio() {
    setTopo('NeuroClinic', 'inicio', false);
    const grupos = {};
    P.forEach((p) => { (grupos[p.cat] = grupos[p.cat] || []).push(p); });
    const ordem = ['PS', 'Enfermaria/PS', 'Enfermaria', 'Imagem'];
    const nomesGrupo = { 'PS': 'Emergências (PS)', 'Enfermaria/PS': 'PS e enfermaria', 'Enfermaria': 'Enfermaria', 'Imagem': 'Neuroimagem' };

    app.innerHTML = `
      <input id="q" class="busca" type="search" placeholder="Buscar: AVC, EME, HSA, NIHSS, SGB…" autocomplete="off">
      <div id="res"></div>
      <div id="padrao">
        <h2>Acesso rápido</h2>
        <div class="lista">
          <a class="item" href="#/mapa"><b>🧠 Mapa do AVC</b><small>Toque no território e veja a artéria e a síndrome</small></a>
          <a class="item" href="#/exame"><b>🩺 Exame neurológico guiado</b><small>Passo a passo + resumo pronto para a evolução</small></a>
          <a class="item" href="#/e/nihss"><b>📊 NIHSS</b><small>Cálculo automático</small></a>
          <a class="item" href="#/e/glasgow"><b>📊 Glasgow (GCS-P)</b><small>Com resposta pupilar</small></a>
        </div>
        ${ordem.filter((g) => grupos[g]).map((g) => `
          <h2>${nomesGrupo[g]}</h2>
          <div class="lista">${grupos[g].map(itemProtocolo).join('')}</div>`).join('')}
        <p class="rodape">Ferramenta de apoio ao estudo e à prática. Confira doses e siga o protocolo da sua instituição.</p>
      </div>`;

    const q = document.getElementById('q');
    const res = document.getElementById('res');
    const padrao = document.getElementById('padrao');
    q.addEventListener('input', () => {
      const r = buscar(q.value);
      if (!q.value.trim()) { res.innerHTML = ''; padrao.hidden = false; return; }
      padrao.hidden = true;
      res.innerHTML = r.length
        ? `<div class="lista">${r.map((x) => x.tipo === 'm' ? '<a class="item" href="#/mapa"><b>🧠 Mapa do AVC</b><small>Territórios arteriais e síndromes</small></a>' : x.tipo === 'p' ? itemProtocolo(x.item) : itemEscala(x.item)).join('')}</div>`
        : `<p class="vazio">Nada encontrado para "${esc(q.value)}".<br><br><a class="btn claude" href="#/claude?q=${encodeURIComponent(q.value)}">Perguntar ao Claude</a></p>`;
    });
  }

  const itemProtocolo = (p) => `<a class="item" href="#/p/${p.id}"><b>${esc(p.nome)}</b><small>${esc(p.resumo)}</small></a>`;
  const itemEscala = (e) => `<a class="item" href="#/e/${e.id}"><b>📊 ${esc(e.nome)}</b><span class="tag">Escala</span></a>`;

  function telaProtocolo(id) {
    const p = P.find((x) => x.id === id);
    if (!p) return telaInicio();
    setTopo(p.nome, 'inicio', true);

    const fluxo = p.fluxo.map((s, i) => `
      ${i ? '<div class="seta">↓</div>' : ''}
      <div class="passo ${s.tipo}">
        <h3>${esc(s.t)}</h3>
        <ul>${s.itens.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </div>`).join('');

    let html = `
      <div class="card"><p class="resumo" style="margin:0">${esc(p.resumo)}</p></div>
      ${p.id === 'avci' ? '<div class="lista" style="margin-bottom:12px"><a class="item" href="#/mapa"><b>🧠 Mapa do AVC</b><small>Territórios, vasos e síndromes — onde está a lesão?</small></a><a class="item" href="#/e/bamford"><b>📊 Bamford (OCSP)</b><small>Classificação clínica na admissão: TACS, PACS, LACS, POCS</small></a><a class="item" href="#/e/toast"><b>📊 TOAST</b><small>Classificação da causa e prevenção secundária</small></a></div>' : ''}
      ${p.calc ? '<div class="card" id="calc"></div>' : ''}
      <div class="card"><div class="secao-tit">Fluxograma</div>${fluxo}</div>`;

    if (p.figuras || p.videos) html += `<div class="card"><div class="secao-tit">Imagens e vídeos</div>
      ${(p.figuras || []).map(figuraHTML).join('')}
      ${p.videos ? `<div class="btns">${p.videos.map((v) => `<a class="btn sec" href="${yt(v[1])}" target="_blank" rel="noopener">▶️ ${esc(v[0])}</a>`).join('')}</div>` : ''}</div>`;

    if (p.contra) html += `
      <div class="card"><details><summary>Contraindicações à trombólise (principais)</summary>
        <ul class="simples" style="margin-top:8px">${p.contra.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      </details></div>`;

    if (p.tabela) html += `
      <div class="card"><div class="secao-tit">${esc(p.tabela.titulo)}</div>${p.tabela.cards
        ? p.tabela.linhas.map((l) => `<div class="med"><b>${esc(l[0])}</b><small>${esc(l[1])}</small><span class="dose" style="display:block;margin-top:3px">${esc(l[2])}</span></div>`).join('')
        : tabela(p.tabela.cab, p.tabela.linhas)}</div>`;

    if (p.exames && p.exames.length) html += `
      <div class="card"><div class="secao-tit">Exames a solicitar</div>
        <ul class="simples">${p.exames.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="btns"><button class="btn sec" id="copiarEx">Copiar lista de exames</button></div>
      </div>`;

    if (p.meds && p.meds.length) html += `
      <div class="card"><div class="secao-tit">Medicamentos</div>
        ${p.meds.map((m) => `<div class="med"><b>${esc(m.n)}</b><span class="dose">${esc(m.d)}</span>${m.o ? `<small>${esc(m.o)}</small>` : ''}</div>`).join('')}
      </div>`;

    if (p.alertas) html += `<div class="card">${p.alertas.map((a) => `<div class="passo alerta"><h3>Atenção</h3><ul><li>${esc(a)}</li></ul></div>`).join('')}</div>`;

    if (p.links) html += `
      <div class="card"><div class="secao-tit">Imagens de exemplo</div>
        <div class="btns">${p.links.map((l) => `<a class="btn sec" href="${l.u}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>`).join('')}</div>
      </div>`;

    html += `
      <div class="card"><div class="btns" style="margin:0">
        <a class="btn claude" href="#/claude?ctx=${p.id}">💬 Perguntar ao Claude sobre um caso</a>
      </div></div>
      <div class="card fontes"><b>Fontes</b><ul class="simples">${p.fontes.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>`;

    app.innerHTML = html;

    const ce = document.getElementById('copiarEx');
    if (ce) ce.addEventListener('click', async () => { if (await copiar(p.exames.join('\n'))) toast('Exames copiados'); });
    if (p.calc === 'trombolise') calcTrombolise();
    if (p.calc === 'eme') calcEME();
  }

  function tabela(cab, linhas) {
    return `<div class="tabela-wrap"><table><thead><tr>${cab.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${linhas.map((l) => `<tr>${l.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  // ---------- calculadoras ----------
  function campoPeso(onChange) {
    const peso = store.get('peso', '');
    return {
      html: `<label class="campo" for="peso">Peso (kg)</label><input id="peso" type="number" inputmode="decimal" min="1" max="300" placeholder="ex.: 70" value="${esc(peso)}">`,
      bind() {
        const el = document.getElementById('peso');
        const f = () => { store.set('peso', el.value); onChange(parseFloat(String(el.value).replace(',', '.'))); };
        el.addEventListener('input', f); f();
      }
    };
  }
  const linha = (a, b) => `<div class="linha"><span>${a}</span><b>${b}</b></div>`;

  function calcTrombolise() {
    const box = document.getElementById('calc');
    const c = campoPeso((w) => {
      const r = document.getElementById('cres');
      if (!w || w <= 0) { r.innerHTML = '<p class="aviso">Informe o peso para calcular.</p>'; return; }
      const alt = Math.min(0.9 * w, 90), bol = alt * 0.1, inf = alt - bol;
      const tnk = Math.min(0.25 * w, 25);
      r.innerHTML = `
        <div class="secao-tit" style="margin-top:6px">Alteplase (1 mg/mL)</div>
        ${linha('Dose total', fmt(alt) + ' mg')}
        ${linha('Bolus em 1 min (10%)', fmt(bol) + ' mg = ' + fmt(bol) + ' mL')}
        ${linha('Infusão em 60 min', fmt(inf) + ' mg = ' + fmt(inf) + ' mL/h')}
        <div class="secao-tit" style="margin-top:12px">Tenecteplase (5 mg/mL)</div>
        ${linha('Bolus único', fmt(tnk) + ' mg = ' + fmt(tnk / 5, 2) + ' mL')}
        <p class="aviso">Alteplase máx. 90 mg; tenecteplase máx. 25 mg. Conferir a apresentação e a diluição do seu hospital. Descartar o excesso do frasco antes de iniciar.</p>`;
    });
    box.innerHTML = `<div class="secao-tit">Calculadora de trombólise</div>${c.html}<div id="cres" class="calc-res"></div>`;
    c.bind();
  }

  function calcEME() {
    const box = document.getElementById('calc');
    const c = campoPeso((w) => {
      const r = document.getElementById('cres');
      if (!w || w <= 0) { r.innerHTML = '<p class="aviso">Informe o peso para calcular.</p>'; return; }
      const dz1 = Math.min(0.15 * w, 10), dz2 = Math.min(0.2 * w, 10);
      const mid = w > 40 ? 10 : 5;
      const lev = Math.min(60 * w, 4500);
      const fen = 20 * w, fenMin = Math.ceil(fen / 50);
      const vpa = Math.min(40 * w, 3000);
      const fb1 = 15 * w, fb2 = 20 * w;
      r.innerHTML = `
        <div class="secao-tit" style="margin-top:6px">1ª linha</div>
        ${linha('Diazepam IV', (dz1 === dz2 ? fmt(dz2) : fmt(dz1) + '–' + fmt(dz2)) + ' mg (máx. 10)')}
        ${linha('Midazolam IM', mid + ' mg')}
        <div class="secao-tit" style="margin-top:12px">2ª linha (escolher 1)</div>
        ${linha('Levetiracetam IV', fmt(lev, 0) + ' mg em 10–15 min')}
        ${linha('Fenitoína IV', fmt(fen, 0) + ' mg em ≥ ' + fenMin + ' min')}
        ${linha('Valproato IV', fmt(vpa, 0) + ' mg em 10 min')}
        ${linha('Fenobarbital IV', fmt(fb1, 0) + '–' + fmt(fb2, 0) + ' mg')}
        <p class="aviso">Fenitoína: até 50 mg/min (idoso/cardiopata 25 mg/min), só em SF 0,9%, com monitor. Ajustar levetiracetam de manutenção à função renal.</p>`;
    });
    box.innerHTML = `<div class="secao-tit">Calculadora de doses — estado de mal</div>${c.html}<div id="cres" class="calc-res"></div>`;
    c.bind();
  }

  // ---------- exame neurológico ----------
  function telaExame() {
    setTopo('Exame neurológico', 'exame', false);
    const sel = store.get('exame', {});
    const obs = store.get('exameObs', {});

    app.innerHTML = `
      <div class="card"><p class="resumo" style="margin:0">Toque na opção de cada item. Já vem marcado o normal: mude só o que estiver alterado. No final, copie o resumo para a evolução.</p></div>
      ${EX.map((s) => `
        <div class="card">
          <div class="secao-tit">${esc(s.titulo)}</div>
          <details><summary>Como fazer</summary><div class="dica">${esc(s.dica)}</div>
            ${s.video ? `<a class="btn sec video" href="${yt(s.video)}" target="_blank" rel="noopener">▶️ Ver vídeos no YouTube</a>` : ''}</details>
          ${(s.figuras || []).map(figuraHTML).join('')}
          ${s.campos.map((c, ci) => `
            <label class="campo">${esc(c.rotulo)}</label>
            <div class="opcoes">${c.opcoes.map((o, oi) => {
              const k = s.id + ':' + ci; const atual = sel[k] || 0;
              return `<button class="op ${atual === oi ? 'sel' : ''} ${oi === 0 ? 'normal' : ''}" data-k="${k}" data-i="${oi}">${esc(o)}</button>`;
            }).join('')}</div>`).join('')}
          <label class="campo">Observação</label>
          <input type="text" data-obs="${s.id}" value="${esc(obs[s.id] || '')}" placeholder="opcional">
        </div>`).join('')}
      <div class="card">
        <div class="secao-tit">Resumo para a evolução</div>
        <div id="resumoEx" class="resumo-exame"></div>
        <div class="btns">
          <button class="btn" id="copiarResumo">📋 Copiar resumo</button>
          <a class="btn claude" id="claudeExame" href="#/claude?ctx=exame">💬 Discutir este exame com o Claude</a>
          <button class="btn sec" id="limpar">Limpar (voltar tudo ao normal)</button>
        </div>
      </div>`;

    const atualizar = () => { document.getElementById('resumoEx').textContent = resumoExame(); };
    app.querySelectorAll('.op').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k, i = Number(b.dataset.i);
      sel[k] = i; store.set('exame', sel);
      app.querySelectorAll(`.op[data-k="${k}"]`).forEach((x) => x.classList.toggle('sel', Number(x.dataset.i) === i));
      atualizar();
    }));
    app.querySelectorAll('[data-obs]').forEach((inp) => inp.addEventListener('input', () => {
      obs[inp.dataset.obs] = inp.value; store.set('exameObs', obs); atualizar();
    }));
    document.getElementById('copiarResumo').addEventListener('click', async () => { if (await copiar(resumoExame())) toast('Resumo copiado'); });
    document.getElementById('limpar').addEventListener('click', () => { store.set('exame', {}); store.set('exameObs', {}); telaExame(); toast('Exame reiniciado'); });
    atualizar();
  }

  function resumoExame() {
    const sel = store.get('exame', {});
    const obs = store.get('exameObs', {});
    const linhas = EX.map((s) => {
      const partes = s.campos.map((c, ci) => c.opcoes[sel[s.id + ':' + ci] || 0]).filter((t) => t && t !== '—');
      let txt = partes.join(', ');
      if (obs[s.id]) txt += '. ' + obs[s.id].trim();
      return `${s.titulo}: ${txt.charAt(0).toUpperCase() + txt.slice(1)}.`;
    });
    return 'EXAME NEUROLÓGICO\n' + linhas.join('\n');
  }

  // ---------- escalas ----------
  function telaEscalas() {
    setTopo('Escalas', 'escalas', false);
    app.innerHTML = `<div class="lista">${E.map((e) => `<a class="item" href="#/e/${e.id}"><b>${esc(e.nome)}</b><small>${esc((e.siglas || []).slice(0, 3).join(' · '))}</small></a>`).join('')}</div>
      <p class="rodape">MoCA não incluída por ser de uso licenciado (mocacognition.com).</p>`;
  }

  function telaEscala(id) {
    const e = E.find((x) => x.id === id);
    if (!e) return telaEscalas();
    setTopo(e.nome.split(/ — | \(/)[0], 'escalas', true);

    if (e.tipo === 'info') {
      app.innerHTML = `
        <div class="card"><div class="secao-tit">${esc(e.nome)}</div>${tabela(e.cab, e.linhas)}</div>
        ${e.extra ? `<div class="card"><div class="secao-tit">${esc(e.extra.titulo)}</div>${tabela(e.extra.cab, e.extra.linhas)}</div>` : ''}
        <div class="card fontes">Fonte: ${esc(e.fonte)}</div>`;
      return;
    }

    if (e.tipo === 'bamford') return telaBamford(e);
    if (e.tipo === 'toast') return telaToast(e);

    if (e.tipo === 'cam') {
      app.innerHTML = `
        <div class="card"><div class="secao-tit">${esc(e.nome)}</div>
          ${e.itens.map((t, i) => `<label class="check"><input type="checkbox" data-i="${i}"> <span>${esc(t)}</span></label>`).join('')}
        </div>
        <div class="resultado" id="resCam"></div>
        <div class="card fontes">Delirium = 1 + 2 + (3 ou 4). Fonte: ${esc(e.fonte)}</div>`;
      const f = () => {
        const v = [...app.querySelectorAll('input[type=checkbox]')].map((x) => x.checked);
        const pos = v[0] && v[1] && (v[2] || v[3]);
        document.getElementById('resCam').textContent = pos ? 'CAM POSITIVO — delirium. Procure a causa (protocolo Delirium).' : 'CAM negativo com os itens marcados.';
      };
      app.querySelectorAll('input[type=checkbox]').forEach((x) => x.addEventListener('change', f)); f();
      return;
    }

    // soma
    const idx = e.itens.map(() => 0);
    app.innerHTML = `
      ${e.figuras ? `<div class="card">${e.figuras.map(figuraHTML).join('')}</div>` : ''}
      ${e.itens.map((it, i) => `
        <div class="card">
          <div class="secao-tit">${esc(it.l)}</div>
          ${it.extra ? `<div class="sugestao"><span class="sug-txt" data-extra="${it.extra}"></span><button class="trocar" data-trocar="${it.extra}">🔄 Trocar</button></div>
          <p class="aviso" style="margin:0 0 8px">${it.extra === 'palavras' ? (i < 3 ? 'Diga as 3 palavras e peça para repetir. Avise que vai perguntar de novo depois.' : 'Mesmas palavras da memória imediata.') : 'Peça para repetir a frase exatamente.'}</p>` : ''}
          <div class="opcoes col">${it.o.map((o, oi) => `
            <button class="op ${oi === 0 ? 'sel' : ''}" data-i="${i}" data-o="${oi}"><span>${esc(o[1])}</span>${it.idx ? '' : `<span class="pts">${o[0]}</span>`}</button>`).join('')}
          </div>
        </div>`).join('')}
      <div class="resultado" id="resEsc"></div>
      <div class="btns"><button class="btn sec" id="copiarEsc">📋 Copiar resultado</button></div>
      <div class="card fontes" style="margin-top:12px">Fonte: ${esc(e.fonte)}</div>`;

    const calc = () => {
      const v = e.itens.map((it, i) => it.o[idx[i]][0]);
      const total = v.reduce((a, b) => a + b, 0);
      return e.interp(total, v, idx);
    };
    const f = () => { document.getElementById('resEsc').textContent = calc(); };
    // sugestões de palavras/frase (MEEM): sempre 3 palavras na tela, as outras ficam escondidas
    const sug = { palavras: store.get('meemPal', 0), frase: store.get('meemFrase', 0) };
    const mostrarSug = () => {
      app.querySelectorAll('[data-extra="palavras"]').forEach((el) => { el.textContent = (window.MEEM_PALAVRAS[sug.palavras] || []).join(' · '); });
      app.querySelectorAll('[data-extra="frase"]').forEach((el) => { el.textContent = '"' + (window.MEEM_FRASES[sug.frase] || '') + '"'; });
    };
    app.querySelectorAll('[data-trocar]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.trocar;
      const lista = k === 'palavras' ? window.MEEM_PALAVRAS : window.MEEM_FRASES;
      sug[k] = (sug[k] + 1) % lista.length;
      store.set(k === 'palavras' ? 'meemPal' : 'meemFrase', sug[k]);
      mostrarSug();
      toast(sug[k] === 0 ? 'Voltou à versão padrão validada' : (k === 'palavras' ? 'Novas palavras' : 'Nova frase'));
    }));
    mostrarSug();
    app.querySelectorAll('.op').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.i), o = Number(b.dataset.o);
      idx[i] = o;
      app.querySelectorAll(`.op[data-i="${i}"]`).forEach((x) => x.classList.toggle('sel', Number(x.dataset.o) === o));
      f();
    }));
    document.getElementById('copiarEsc').addEventListener('click', async () => { if (await copiar(calc())) toast('Resultado copiado'); });
    f();
  }


  // ---------- Bamford e TOAST ----------
  function cardRes(r, extra = '') {
    return `<div class="card" style="border:2px solid ${r.c}"><div class="secao-tit" style="color:${r.c}">${esc(r.n)}</div>
      <ul class="simples">${r.s.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${extra}</div>`;
  }

  function telaBamford(e) {
    const marc = {};
    app.innerHTML = `
      <div class="card"><div class="secao-tit">${esc(e.nome)}</div>
        <p class="resumo" style="margin:0 0 6px">Classificação só clínica, feita à beira do leito na admissão. Marque o que o paciente tem:</p>
        ${window.BAMFORD_ITENS.map((it) => `<label class="check"><input type="checkbox" data-b="${it.k}"> <span>${esc(it.t)}</span></label>`).join('')}
        <p class="aviso">Paciente sonolento ou que não colabora: considere a disfunção cortical e a hemianopsia como presentes.</p>
      </div>
      <div id="resB"></div>
      <div class="card fontes">Fonte: ${esc(e.fonte)}. A classificação vale tanto para infarto quanto para hemorragia — a imagem é que separa.</div>`;
    const calc = () => {
      const m = marc;
      let r = null;
      if (m.tronco) r = 'POCS';
      else if (m.motor && m.hemian && m.cortical) r = 'TACS';
      else if (m.hemian && !m.motor && !m.restrito && !m.cortical) r = 'POCS';
      else if (m.cortical || (m.motor && m.hemian) || m.restrito) r = 'PACS';
      else if (m.motor || m.ataxica) r = 'LACS';
      const box = document.getElementById('resB');
      if (!r) { box.innerHTML = '<div class="card"><p class="resumo" style="margin:0">Marque os achados para ver a classificação.</p></div>'; return; }
      const R = window.BAMFORD_RES[r];
      box.innerHTML = cardRes(R, `<div class="btns"><a class="btn sec" href="${R.mapa}">🧠 Ver o vaso no Mapa do AVC</a><button class="btn sec" id="copB">📋 Copiar</button></div>`);
      document.getElementById('copB').addEventListener('click', async () => { if (await copiar('Classificação de Bamford (OCSP): ' + R.n)) toast('Copiado'); });
    };
    app.querySelectorAll('[data-b]').forEach((x) => x.addEventListener('change', () => { marc[x.dataset.b] = x.checked; calc(); }));
    calc();
  }

  function telaToast(e) {
    const marc = {};
    app.innerHTML = `
      <div class="card"><div class="secao-tit">${esc(e.nome)}</div>
        <p class="resumo" style="margin:0 0 6px">Classificação pela causa, depois da investigação. Marque o que os exames mostraram:</p>
        ${window.TOAST_PERGUNTAS.map((q) => `<label class="check"><input type="checkbox" data-t="${q.k}"> <span><b>${esc(q.t)}</b><br><small style="color:var(--sub)">${esc(q.d)}</small></span></label>`).join('')}
      </div>
      <div id="resT"></div>
      <div class="card fontes">Fonte: ${esc(e.fonte)}</div>`;
    const calc = () => {
      const m = marc;
      const cardio = m.cardio_alto || m.cardio_medio;
      const causas = [cardio && 'cardio', m.grande && 'grande', m.pequeno && 'pequeno', m.outra && 'outra'].filter(Boolean);
      const box = document.getElementById('resT');
      let k, nota = '';
      if (causas.length === 1) {
        k = causas[0];
        if (k === 'cardio' && !m.cardio_alto) nota = 'Só fonte de MÉDIO risco: cardioembolismo POSSÍVEL.';
        if (!m.completa) nota += (nota ? ' ' : '') + 'Investigação ainda incompleta: classificação provisória.';
      } else {
        k = 'indet';
        nota = causas.length > 1 ? 'Duas ou mais causas possíveis.' : m.completa ? 'Investigação completa e negativa: criptogênico (ESUS se o padrão for embólico).' : 'Investigação incompleta — complete antes de concluir.';
      }
      const R = window.TOAST_RES[k];
      box.innerHTML = cardRes(R, `${nota ? `<div class="dica" style="margin-top:10px">💡 ${esc(nota)}</div>` : ''}<div class="btns"><button class="btn sec" id="copT">📋 Copiar</button></div>`);
      document.getElementById('copT').addEventListener('click', async () => { if (await copiar('Classificação TOAST: ' + R.n + (nota ? ' (' + nota + ')' : ''))) toast('Copiado'); });
    };
    app.querySelectorAll('[data-t]').forEach((x) => x.addEventListener('change', () => { marc[x.dataset.t] = x.checked; calc(); }));
    calc();
  }

  // ---------- Perguntar ao Claude ----------
  const MODELOS = [
    { t: 'Interpretar exame de imagem', p: 'Vou anexar uma imagem de exame (sem dados do paciente). Descreva os achados de forma sistemática, diga o que não pode passar despercebido e quais diagnósticos diferenciais considerar. Lembre que vou confirmar com o laudo do radiologista.' },
    { t: 'Discutir um caso', p: 'Caso: [idade, sexo, queixa, tempo de evolução, comorbidades, exame neurológico, exames]. Qual a localização provável da lesão, os principais diagnósticos diferenciais e a conduta inicial?' },
    { t: 'Localizar a lesão', p: 'Achados do exame neurológico: [descreva]. Onde está a lesão (topografia) e por quê?' },
    { t: 'Conduta / prescrição', p: 'Paciente com [diagnóstico], peso [kg], função renal [ClCr/creatinina]. Qual a conduta e a prescrição inicial, com doses?' },
    { t: 'Me prepare para a visita', p: 'Vou apresentar um paciente com [diagnóstico] na visita da neurologia. Quais perguntas o staff provavelmente vai fazer e o que preciso saber?' }
  ];

  function telaClaude(params) {
    setTopo('Perguntar ao Claude', 'claude', false);
    let pre = '';
    const ctx = params.get('ctx');
    if (ctx === 'exame') pre = 'Discuta este exame neurológico: qual a topografia provável e os diagnósticos diferenciais?\n\n' + resumoExame();
    else if (ctx) { const p = P.find((x) => x.id === ctx); if (p) pre = `Tema: ${p.nome}.\nCaso: `; }
    if (params.get('q')) pre = params.get('q');

    app.innerHTML = `
      <div class="card">
        <div class="secao-tit">Sua pergunta</div>
        <label class="campo">Modelos prontos</label>
        <div class="opcoes">${MODELOS.map((m, i) => `<button class="op" data-m="${i}">${esc(m.t)}</button>`).join('')}</div>
        <label class="campo" for="perg">Pergunta</label>
        <textarea id="perg" placeholder="Escreva sua dúvida ou o caso (sem nome do paciente)…">${esc(pre)}</textarea>
        <label class="campo" for="img">Imagem do exame (opcional)</label>
        <input id="img" type="file" accept="image/*">
        <img id="prev" class="preview-img" hidden alt="Pré-visualização">
        <p class="aviso">⚠️ Antes de enviar, confira se a imagem não mostra nome, prontuário, data de nascimento ou rosto do paciente.</p>
        <div class="btns">
          <button class="btn claude" id="enviar">💬 Enviar ao Claude</button>
        </div>
        <p class="aviso" id="comoFunciona">Com imagem: abre o menu de compartilhar — escolha o app do Claude. Sem imagem: abre o Claude com a pergunta já escrita.</p>
      </div>`;

    const perg = document.getElementById('perg');
    const img = document.getElementById('img');
    const prev = document.getElementById('prev');
    app.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => {
      const m = MODELOS[Number(b.dataset.m)];
      perg.value = perg.value.trim() ? perg.value.trim() + '\n\n' + m.p : m.p;
      perg.focus();
    }));
    img.addEventListener('change', () => {
      const f = img.files[0];
      if (f) { prev.src = URL.createObjectURL(f); prev.hidden = false; } else prev.hidden = true;
    });
    document.getElementById('enviar').addEventListener('click', async () => {
      const texto = montarPrompt(perg.value);
      if (!perg.value.trim() && !img.files[0]) { toast('Escreva a pergunta ou anexe uma imagem'); return; }
      const f = img.files[0];
      if (f) {
        if (navigator.canShare && navigator.canShare({ files: [f] })) {
          try { await copiar(texto); await navigator.share({ files: [f], text: texto, title: 'NeuroClinic' }); return; }
          catch (err) { if (err && err.name === 'AbortError') return; }
        }
        await copiar(texto);
        toast('Texto copiado. No Claude, anexe a imagem e cole o texto.');
        setTimeout(() => abrirClaude(''), 900);
        return;
      }
      abrirClaude(texto);
    });
  }

  function montarPrompt(p) {
    return 'Sou residente de clínica médica, no rodízio de neurologia. Responda de forma prática, citando guidelines quando relevante.\n\n' + p.trim();
  }
  function abrirClaude(texto) {
    const url = 'https://claude.ai/new' + (texto ? '?q=' + encodeURIComponent(texto) : '');
    window.open(url, '_blank', 'noopener');
  }


  // ---------- mapa do AVC ----------
  function telaMapa(camada, sel) {
    camada = ['territorios', 'vasos', 'funcoes', 'cortes'].includes(camada) ? camada : 'territorios';
    setTopo('Mapa do AVC', 'inicio', true);
    const PA = window.MAPA_PATHS, P2 = window.MAPA_PATHS2;
    const svg = (img, w, h, vb, rot, regs) => `
      <div class="mapa-vista">
        <svg viewBox="${vb}" role="img" aria-label="${rot}">
          <image href="img/${img}" x="0" y="0" width="${w}" height="${h}"/>
          ${regs.map((r) => `<path class="terr ${sel === r.k ? 'on' : ''}" data-k="${r.k}" d="${r.d}" fill="${r.c}" stroke="${r.c}" fill-rule="evenodd"/>`).join('')}
        </svg>
        <div class="mapa-rot">${rot}</div>
      </div>`;
    let itens, vistas, nota = '';
    if (camada === 'territorios') {
      itens = window.MAPA_AVC;
      const regs = (n) => itens.filter((a) => PA[n][a.k]).map((a) => ({ k: a.k, c: a.c, d: PA[n][a.k] }));
      vistas = svg('cerebro-lateral.jpg', 1024, 1024, '50 95 930 830', 'Vista lateral', regs('lateral')) + svg('cerebro-medial.jpg', 1024, 1024, '50 95 930 830', 'Vista medial', regs('medial'));
    } else if (camada === 'vasos') {
      itens = window.MAPA_VASOS;
      const P3 = window.MAPA_PATHS3;
      const regs3 = (n) => itens.filter((a) => P3[n][a.k]).map((a) => ({ k: a.k, c: a.c, d: P3[n][a.k] }));
      vistas = svg('vaso-willis.jpg', 864, 1152, '50 70 764 1010', 'Polígono de Willis — visto de baixo, frente para cima', regs3('willis')) +
        svg('vaso-acm.jpg', 864, 1152, '190 200 640 900', 'Corte coronal — trajeto da ACM', regs3('acm'));
      nota = '<p class="aviso" style="margin:6px 0 0">A conduta segue a diretriz AHA/ASA 2026. Veja também a tabela no protocolo de AVC isquêmico.</p>';
    } else if (camada === 'funcoes') {
      itens = window.MAPA_FUN;
      vistas = svg('cerebro-lateral.jpg', 1024, 1024, '50 95 930 830', 'Vista lateral — hemisfério esquerdo (dominante)', itens.map((a) => ({ k: a.k, c: a.c, d: P2.fun[a.k] })));
    } else {
      itens = window.MAPA_CORTES;
      const ax = itens.filter((a) => a.v === 'ax').map((a) => ({ k: a.k, c: a.c, d: P2.ax[a.k] }));
      const tr = itens.filter((a) => a.v === 'tr').map((a) => ({ k: a.k, c: a.c, d: P2.tr[a.k] }));
      vistas = svg('corte-axial.jpg', 1024, 1024, '130 240 764 460', 'Corte axial — núcleos da base (frente para cima)', ax) +
        svg('corte-tronco.jpg', 864, 1152, '200 50 464 330', 'Mesencéfalo', tr.filter((r) => ['parinaud', 'benedikt', 'weber'].includes(r.k))) +
        svg('corte-tronco.jpg', 864, 1152, '180 400 504 370', 'Ponte', tr.filter((r) => r.k.startsWith('ponte'))) +
        svg('corte-tronco.jpg', 864, 1152, '240 800 384 300', 'Bulbo', tr.filter((r) => r.k.startsWith('bulbo')));
      nota = '<p class="aviso" style="margin:6px 0 0">Tronco: frente do tronco voltada para baixo; a lesão está desenhada de um lado só.</p>';
    }
    const a = itens.find((x) => x.k === sel);
    const abas = [['territorios', 'Territórios'], ['vasos', 'Vasos'], ['funcoes', 'Funções'], ['cortes', 'Cortes']];
    app.innerHTML = `
      <div class="seg">${abas.map((t) => `<a href="#/mapa/${t[0]}" class="${camada === t[0] ? 'on' : ''}">${t[1]}</a>`).join('')}</div>
      <div class="card">
        ${vistas}${nota}
        <div class="opcoes" style="margin-top:8px">${itens.map((x) => `<button class="op chip-terr ${sel === x.k ? 'sel' : ''}" data-k="${x.k}" style="${sel === x.k ? `background:${x.c};border-color:${x.c}` : `border-color:${x.c}`}">${esc(camada === 'territorios' ? x.k : camada === 'vasos' ? ({ aci: 'ACI', m1: 'M1', lenticulo: 'Lenticuloestriadas', m2: 'M2', m3: 'M3', m4: 'M4', aca: 'ACA', acom: 'Com. anterior', pcom: 'Com. posterior', acp: 'ACP', basilar: 'Basilar', sca: 'SCA', aica: 'AICA', vert: 'Vertebrais', pica: 'PICA', esp: 'Espinhal anterior' }[x.k] || x.k) : ((t) => t.charAt(0).toUpperCase() + t.slice(1))(x.n.split(' (')[0].split(' — ').slice(-1)[0]))}</button>`).join('')}</div>
      </div>
      <div id="infoTerr">${a ? `
        <div class="card" style="border:2px solid ${a.c}">
          <div class="secao-tit" style="color:${a.c}">${esc(a.n)}</div>
          <ul class="simples">${a.s.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="dica" style="margin-top:10px">💡 ${esc(a.dica)}</div>
          ${['territorios', 'vasos'].includes(camada) ? '<div class="btns"><a class="btn sec" href="#/p/avci">Protocolo AVC isquêmico</a></div>' : ''}
        </div>` : '<div class="card"><p class="resumo" style="margin:0">Toque em uma área colorida (ou nos botões) para ver a estrutura, a artéria e a síndrome clínica.</p></div>'}
      </div>
      ${camada === 'territorios' ? `<div class="card"><div class="secao-tit">Outras síndromes</div>
        ${window.SINDROMES_EXTRAS.map((g) => `<details class="fig"><summary>${esc(g.t)}</summary><ul class="simples" style="margin-top:8px">${g.i.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('')}
      </div>` : ''}
      <div class="card fontes"><b>Fontes</b><ul class="simples">${window.MAPA_FONTES.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <p style="margin:6px 0 0">Áreas e territórios aproximados: há variação anatômica entre pessoas.</p></div>`;
    app.querySelectorAll('[data-k]').forEach((el) => el.addEventListener('click', () => {
      const k = el.dataset.k, novo = k === sel ? '' : k;
      history.replaceState(null, '', '#/mapa/' + camada + (novo ? '/' + novo : ''));
      const y = window.scrollY; telaMapa(camada, novo); window.scrollTo(0, y);
      if (novo) { const info = document.getElementById('infoTerr'); if (info && info.getBoundingClientRect().top > window.innerHeight - 120) info.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }));
  }

  // ---------- roteador ----------
  function rota() {
    const h = location.hash.slice(1) || '/';
    const [path, qs] = h.split('?');
    const params = new URLSearchParams(qs || '');
    const partes = path.split('/').filter(Boolean);
    if (partes[0] === 'p') return telaProtocolo(partes[1]);
    if (partes[0] === 'exame') return telaExame();
    if (partes[0] === 'escalas') return telaEscalas();
    if (partes[0] === 'e') return telaEscala(partes[1]);
    if (partes[0] === 'claude') return telaClaude(params);
    if (partes[0] === 'mapa') {
      if (['ACM', 'ACA', 'ACP', 'VB'].includes(partes[1])) return telaMapa('territorios', partes[1]);
      return telaMapa(partes[1], partes[2] || '');
    }
    return telaInicio();
  }
  window.addEventListener('hashchange', rota);
  rota();

  // ---------- offline ----------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
