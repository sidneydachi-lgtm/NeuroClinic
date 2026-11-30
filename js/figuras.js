// NeuroClinic — ilustrações próprias (SVG), funcionam offline
// Cores seguem o tema: traço = currentColor; destaque = var(--alerta) / var(--acento)
(function () {
  const st = (c = 'currentColor', w = 2.2) => `stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const S = st();
  const R = 'stroke="var(--alerta)" stroke-width="2.4" fill="none" stroke-linecap="round"';
  const txt = (x, y, t, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" fill="currentColor" ${extra}>${t}</text>`;

  // rosto: tipo = normal | central | periferica (lado paralisado = direita do paciente = esquerda da imagem)
  function rosto(dx, tipo) {
    const g = [];
    g.push(`<ellipse cx="${dx + 60}" cy="80" rx="44" ry="56" ${S}/>`);
    // rugas da testa (pedido: "franza a testa")
    const rugasEsq = tipo !== 'periferica';
    [38, 45, 52].forEach((y) => {
      if (rugasEsq) g.push(`<path d="M${dx + 34} ${y + 2} Q${dx + 46} ${y - 3} ${dx + 58} ${y}" ${st('currentColor', 1.4)}/>`);
      g.push(`<path d="M${dx + 62} ${y} Q${dx + 74} ${y - 3} ${dx + 86} ${y + 2}" ${st('currentColor', 1.4)}/>`);
    });
    // sobrancelhas
    const sbE = tipo === 'periferica' ? 66 : 61;
    g.push(`<path d="M${dx + 32} ${sbE} Q${dx + 42} ${sbE - 5} ${dx + 53} ${sbE}" ${S}/>`);
    g.push(`<path d="M${dx + 67} 61 Q${dx + 78} 56 ${dx + 88} 61" ${S}/>`);
    // olhos
    if (tipo === 'periferica') {
      g.push(`<ellipse cx="${dx + 43}" cy="74" rx="9" ry="6.5" ${S}/><circle cx="${dx + 43}" cy="74" r="2.6" fill="currentColor"/>`);
    } else {
      g.push(`<ellipse cx="${dx + 43}" cy="74" rx="8" ry="4.5" ${S}/><circle cx="${dx + 43}" cy="74" r="2.4" fill="currentColor"/>`);
    }
    g.push(`<ellipse cx="${dx + 77}" cy="74" rx="8" ry="4.5" ${S}/><circle cx="${dx + 77}" cy="74" r="2.4" fill="currentColor"/>`);
    // nariz
    g.push(`<path d="M${dx + 60} 78 L${dx + 56} 98 Q${dx + 60} 101 ${dx + 64} 98" ${S}/>`);
    // sulcos nasolabiais e boca (pedido: "mostre os dentes")
    if (tipo === 'normal') {
      g.push(`<path d="M${dx + 52} 99 Q${dx + 42} 106 ${dx + 41} 114" ${st('currentColor', 1.5)}/>`);
      g.push(`<path d="M${dx + 68} 99 Q${dx + 78} 106 ${dx + 79} 114" ${st('currentColor', 1.5)}/>`);
      g.push(`<path d="M${dx + 42} 113 Q${dx + 60} 128 ${dx + 78} 113" ${S}/><path d="M${dx + 42} 113 Q${dx + 60} 118 ${dx + 78} 113" ${st('currentColor', 1.4)}/>`);
    } else {
      g.push(`<path d="M${dx + 68} 99 Q${dx + 78} 106 ${dx + 79} 113" ${st('currentColor', 1.5)}/>`);
      g.push(`<path d="M${dx + 45} 121 Q${dx + 58} 127 ${dx + 79} 112" ${S}/><path d="M${dx + 45} 121 Q${dx + 60} 119 ${dx + 79} 112" ${st('currentColor', 1.4)}/>`);
    }
    return g.join('');
  }

  const face = `
  <svg viewBox="0 0 390 200" role="img" aria-label="Paralisia facial central e periférica">
    ${rosto(0, 'normal')}${rosto(135, 'central')}${rosto(270, 'periferica')}
    ${txt(60, 152, 'Normal', 'font-weight="700"')}
    ${txt(195, 152, 'Central', 'font-weight="700"')}
    ${txt(195, 166, 'testa preservada')}
    ${txt(195, 180, 'só a face inferior cai')}
    ${txt(330, 152, 'Periférica', 'font-weight="700"')}
    ${txt(330, 166, 'testa lisa, olho não fecha')}
    ${txt(330, 180, 'hemiface inteira')}
    <path d="M178 125 l-6 6 M178 125 l-8 -1" ${R}/><path d="M313 125 l-6 6 M313 125 l-8 -1" ${R}/>
  </svg>`;
  const faceLegenda = 'Paralisia da hemiface DIREITA do paciente (à esquerda na imagem), pedindo para franzir a testa e mostrar os dentes. Central (AVC, lesão acima do núcleo do VII): a testa enruga dos dois lados, porque a parte superior da face tem inervação cortical bilateral. Periférica (Bell, lesão do nervo): a hemiface toda fica paralisada, com testa lisa, sobrancelha caída e olho que não fecha (sinal de Bell: o olho rola para cima ao tentar fechar).';

  function olho(cx, cy, r) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="13" ${S}/><circle cx="${cx}" cy="${cy}" r="11" stroke="currentColor" stroke-width="1.2" fill="none" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="currentColor"/>`;
  }
  const pupilas = `
  <svg viewBox="0 0 390 230" role="img" aria-label="Alterações pupilares">
    ${olho(70, 30, 4.5)}${olho(130, 30, 4.5)}${txt(100, 60, 'Isocóricas', 'font-weight="700"')}${txt(100, 73, 'normal')}
    ${olho(260, 30, 4.5)}${olho(320, 30, 9)}${txt(290, 60, 'Anisocoria', 'font-weight="700"')}${txt(290, 73, 'pupila dilatada de um lado:')}${txt(290, 86, 'III nervo / herniação')}
    ${olho(70, 140, 9.5)}${olho(130, 140, 9.5)}${txt(100, 170, 'Midríase bilateral', 'font-weight="700"')}${txt(100, 183, 'fixa: dano grave de tronco,')}${txt(100, 196, 'anticolinérgico, simpaticomimético')}
    ${olho(260, 140, 1.6)}${olho(320, 140, 1.6)}${txt(290, 170, 'Miose puntiforme', 'font-weight="700"')}${txt(290, 183, 'opioide, lesão pontina,')}${txt(290, 196, 'organofosforado')}
  </svg>`;
  const pupilasLegenda = 'Os desenhos mostram os olhos do paciente como você os vê. Anisocoria com rebaixamento de consciência é emergência (herniação uncal comprime o III nervo do mesmo lado). Pupila pequena com ptose do mesmo lado = síndrome de Horner (pensar em dissecção de carótida).';

  const V = "var(--alerta)";
  const posturas = `
  <svg viewBox="0 0 390 250" role="img" aria-label="Decorticação e descerebração">
    <g>
      <circle cx="38" cy="60" r="14" ${S}/>
      <path d="M52 62 L215 62" ${S}/>
      <path d="M215 60 L330 58 M215 64 L330 66" ${S}/>
      <path d="M330 58 l14 8 M330 66 l14 8" ${S}/>
      <path d="M72 62 L120 74 L92 40" ${st(V, 3)}/>
      <circle cx="90" cy="37" r="6" fill="${V}"/>
      ${txt(195, 102, 'Decorticação (flexão anormal) — Glasgow motor 3', 'font-weight="700"')}
      ${txt(195, 116, 'braços fletidos sobre o tórax, punhos fechados, pernas estendidas')}
      ${txt(195, 130, 'lesão acima do tronco (hemisférios, cápsula interna)')}
    </g>
    <g transform="translate(0,125)">
      <circle cx="34" cy="52" r="14" ${S}/>
      <path d="M48 58 Q52 50 60 50" ${st('currentColor', 1.6)}/>
      <path d="M50 58 L215 60" ${S}/>
      <path d="M215 58 L330 56 M215 62 L330 64" ${S}/>
      <path d="M330 56 l14 8 M330 64 l14 8" ${S}/>
      <path d="M72 64 L180 80" ${st(V, 3)}/>
      <path d="M180 80 l12 0 M180 80 l9 8" ${st(V, 3)}/>
      ${txt(195, 104, 'Descerebração (extensão) — Glasgow motor 2', 'font-weight="700"')}
      ${txt(195, 118, 'braços estendidos ao lado do corpo, em pronação; pescoço em extensão')}
    </g>
  </svg>`;
  const posturasLegenda = 'Descerebração indica lesão no tronco cerebral (mesencéfalo/ponte) ou herniação, e tem pior prognóstico que a decorticação. No Glasgow, use a melhor resposta motora em qualquer membro.';

  function pe(dx, positivo) {
    const g = [];
    g.push(`<path d="M${dx + 20} 40 L${dx + 20} 95 Q${dx + 20} 112 ${dx + 40} 114 L${dx + 140} 116 Q${dx + 152} 116 ${dx + 152} 106 Q${dx + 150} 98 ${dx + 130} 92 L${dx + 70} 80 L${dx + 50} 40" ${S}/>`);
    if (positivo) {
      g.push(`<path d="M${dx + 140} 96 Q${dx + 158} 80 ${dx + 162} 66" ${st('var(--alerta)', 3)}/>`);
      g.push(`<path d="M${dx + 132} 94 L${dx + 150} 76 M${dx + 126} 92 L${dx + 138} 72" ${st('currentColor', 1.6)}/>`);
    } else {
      g.push(`<path d="M${dx + 148} 108 Q${dx + 164} 114 ${dx + 162} 128" ${st('var(--acento)', 3)}/>`);
    }
    g.push(`<path d="M${dx + 40} 122 Q${dx + 100} 132 ${dx + 128} 124" ${R} stroke-dasharray="4 3"/><path d="M${dx + 128} 124 l-8 -4 M${dx + 128} 124 l-7 5" ${R}/>`);
    return g.join('');
  }
  const babinski = `
  <svg viewBox="0 0 390 180" role="img" aria-label="Reflexo cutâneo-plantar">
    ${pe(0, false)}${pe(195, true)}
    ${txt(95, 155, 'Flexão (normal)', 'font-weight="700"')}${txt(95, 169, 'hálux desce')}
    ${txt(290, 155, 'Babinski (extensão)', 'font-weight="700"')}${txt(290, 169, 'hálux sobe, dedos em leque')}
  </svg>`;
  const babinskiLegenda = 'Estimule a borda LATERAL da planta, do calcanhar em direção aos dedos, curvando na base dos dedos (linha tracejada). Use algo rombo (chave, cabo do martelo). Babinski indica lesão do neurônio motor superior (via piramidal). Em menores de ~1 ano é normal.';

  const pronacao = `
  <svg viewBox="0 0 390 200" role="img" aria-label="Manobra deficitária dos braços">
    ${txt(195, 16, 'Braços estendidos, palmas para cima, olhos fechados, 20–30 s', 'font-weight="700"')}
    <circle cx="70" cy="48" r="16" ${S}/>
    <path d="M70 64 L70 150 M70 150 L52 190 M70 150 L88 190" ${S}/>
    <path d="M70 72 L205 72" ${st('var(--acento)')}/>
    <path d="M205 66 q10 6 0 12" ${st('var(--acento)')}/>
    <path d="M70 80 L196 118" ${st('var(--alerta)')} stroke-dasharray="6 4"/>
    <path d="M196 112 q10 4 4 14" ${st('var(--alerta)')}/>
    ${txt(290, 66, 'Braço normal: fica na altura', 'fill="var(--acento)"')}
    ${txt(300, 136, 'Braço parético: prona e cai', 'fill="var(--alerta)"')}
    
  </svg>`;
  const pronacaoLegenda = 'Manobra de Barré dos membros superiores (desvio pronador). Detecta paresia sutil de neurônio motor superior, antes de aparecer na força graduada. Para os membros inferiores, use Mingazzini: paciente deitado, quadris e joelhos a 90°; a perna parética cai primeiro.';


  // ---- ilustrações geradas no Gemini (conferidas) ----
  const imgCols = (src, rot) => `<div class="fig-img"><img src="${src}" alt="" loading="lazy"><div class="fig-cols">${rot.map((r) => `<span>${r}</span>`).join('')}</div></div>`;
  const imgRows = (src, rot, lado = 'left') => `<div class="fig-img rows"><img src="${src}" alt="" loading="lazy">${rot.map((r, i) => `<span class="fig-tag" style="top:${i * 50 + 2}%;${lado}:8px">${r}</span>`).join('')}</div>`;
  const pupGrid = `<div class="fig-grid">${[
    ['Isocóricas', 'normal'], ['Anisocoria', 'pupila E dilatada: III nervo / herniação'],
    ['Midríase bilateral', 'fixa: lesão grave de tronco, anticolinérgico'], ['Miose puntiforme', 'opioide, lesão pontina, organofosforado']
  ].map((r, i) => `<figure><img src="img/ex-pupila${i}.jpg" alt="" loading="lazy"><figcaption><b>${r[0]}</b><br>${r[1]}</figcaption></figure>`).join('')}</div>`;

  window.FIGURAS_TIT = { face: 'Paralisia facial central × periférica', pupilas: 'Alterações pupilares', posturas: 'Decorticação × descerebração', babinski: 'Sinal de Babinski', pronacao: 'Manobra deficitária (Barré)', meningeos: 'Kernig e Brudzinski', romberg: 'Teste de Romberg', dixhallpike: 'Manobra de Dix-Hallpike' };
  window.FIGURAS = {
    face: { svg: imgCols('img/ex-face.jpg', ['Central', 'Periférica']), leg: faceLegenda.replace('Paralisia da hemiface DIREITA do paciente (à esquerda na imagem), pedindo para franzir a testa e mostrar os dentes.', 'Lesão do lado DIREITO do paciente (à esquerda na imagem), sorrindo e levantando as sobrancelhas.') },
    pupilas: { svg: pupGrid, leg: pupilasLegenda.replace('Os desenhos mostram', 'As imagens mostram') },
    posturas: { svg: imgRows('img/ex-posturas.jpg', ['Decorticação — M3', 'Descerebração — M2'], 'right'), leg: 'Decorticação: braços fletidos sobre o tórax, punhos fechados, pernas estendidas — lesão acima do tronco (hemisférios, cápsula interna). Descerebração: braços estendidos e em pronação, pescoço em extensão — lesão no tronco (mesencéfalo/ponte) ou herniação, com pior prognóstico. No Glasgow, use a melhor resposta motora em qualquer membro.' },
    babinski: { svg: imgCols('img/ex-babinski.jpg', ['Flexão (normal)', 'Babinski (extensão)']), leg: babinskiLegenda.replace(' (linha tracejada)', '') },
    pronacao: { svg: imgCols('img/ex-barre.jpg', ['Braço direito do paciente: prona e cai (parético)']), leg: pronacaoLegenda },
    meningeos: { svg: imgRows('img/ex-meningeos.jpg', ['Kernig', 'Brudzinski']), leg: 'Kernig: com quadril e joelho a 90°, a extensão passiva do joelho provoca dor e resistência. Brudzinski: a flexão passiva do pescoço provoca flexão involuntária dos quadris e joelhos. São específicos, mas pouco sensíveis — a ausência não exclui meningite.' },
    dixhallpike: { svg: imgRows('img/ex-dixhallpike.jpg', ['1. Sentado, cabeça girada 45°', '2. Deitado, cabeça pendente']), leg: 'Gire a cabeça 45° para o lado testado e deite o paciente rapidamente, com a cabeça pendente uns 20° abaixo da maca. Observe os olhos por 30–40 s. Positivo (VPPB de canal posterior do lado testado): após alguns segundos de latência, nistagmo torcional batendo para o ouvido de baixo e para cima, com vertigem, durando menos de 1 min e que diminui ao repetir. Teste os dois lados. Positivo → manobra de Epley do mesmo lado. Nistagmo sem latência, vertical para baixo ou que não cansa → pense em causa central.' },
    romberg: { svg: imgRows('img/ex-romberg.jpg', ['Olhos abertos: estável', 'Olhos fechados: cai']), leg: 'Paciente em pé, pés juntos, braços ao lado do corpo; observe 30–60 s com olhos abertos e depois fechados, sempre pronto para amparar. Romberg positivo = cai ou oscila muito SÓ de olhos fechados → déficit proprioceptivo (cordão posterior, neuropatia sensitiva, B12, tabes). Se já é instável de olhos abertos, pense em ataxia cerebelar (aí o Romberg não se aplica).' }
  };
})();
