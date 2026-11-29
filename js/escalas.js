// NeuroClinic — escalas
// tipo 'soma': itens com opções {v, t}; interp(total, valores) → texto
// tipo 'info': tabela de referência
// tipo 'cam': algoritmo CAM

window.ESCALAS = [
  {
    id: 'glasgow', figuras: ['posturas'], nome: 'Escala de Coma de Glasgow (com resposta pupilar)', siglas: ['GCS', 'Glasgow', 'ECG', 'GCS-P'],
    tipo: 'soma',
    itens: [
      { l: 'Abertura ocular', o: [[4, 'Espontânea'], [3, 'Ao som'], [2, 'À pressão'], [1, 'Ausente']] },
      { l: 'Resposta verbal', o: [[5, 'Orientada'], [4, 'Confusa'], [3, 'Palavras'], [2, 'Sons'], [1, 'Ausente']] },
      { l: 'Resposta motora', o: [[6, 'Obedece a comandos'], [5, 'Localiza estímulo'], [4, 'Flexão normal (retirada)'], [3, 'Flexão anormal (decorticação)'], [2, 'Extensão (descerebração)'], [1, 'Ausente']] },
      { l: 'Reatividade pupilar (subtrai)', o: [[0, 'Ambas reagem'], [-1, 'Uma não reage'], [-2, 'Nenhuma reage']] }
    ],
    interp: (t, v) => {
      const gcs = v[0] + v[1] + v[2];
      let g = gcs >= 13 ? 'leve' : gcs >= 9 ? 'moderado' : 'grave';
      return `Glasgow ${gcs} (O${v[0]} V${v[1]} M${v[2]}) — ${g}. GCS-P = ${t}.` + (gcs <= 8 ? ' Glasgow ≤ 8: avaliar proteção de via aérea.' : '');
    },
    fonte: 'Teasdale G et al., 2014 / GCS-P: Brennan PM et al., J Neurosurg 2018'
  },
  {
    id: 'nihss', nome: 'NIHSS — National Institutes of Health Stroke Scale', siglas: ['NIHSS', 'NIH', 'escala de AVC'],
    tipo: 'soma',
    itens: [
      { l: '1a. Nível de consciência', o: [[0, 'Alerta'], [1, 'Desperta com estímulo leve'], [2, 'Só responde a estímulo repetido/doloroso'], [3, 'Coma / só reflexos']] },
      { l: '1b. Perguntas (mês e idade)', o: [[0, 'Ambas corretas'], [1, 'Uma correta'], [2, 'Nenhuma correta']] },
      { l: '1c. Comandos (abrir/fechar olhos e mão)', o: [[0, 'Ambos corretos'], [1, 'Um correto'], [2, 'Nenhum correto']] },
      { l: '2. Olhar conjugado', o: [[0, 'Normal'], [1, 'Paralisia parcial'], [2, 'Desvio forçado']] },
      { l: '3. Campos visuais', o: [[0, 'Sem perda'], [1, 'Hemianopsia parcial'], [2, 'Hemianopsia completa'], [3, 'Hemianopsia bilateral / cegueira']] },
      { l: '4. Paralisia facial', o: [[0, 'Normal'], [1, 'Leve (apagamento do sulco)'], [2, 'Parcial (face inferior)'], [3, 'Completa (superior e inferior)']] },
      { l: '5a. Motor — braço esquerdo (10 s)', o: [[0, 'Sem queda'], [1, 'Queda antes de 10 s, sem tocar a cama'], [2, 'Algum esforço contra gravidade'], [3, 'Sem esforço contra gravidade'], [4, 'Sem movimento'], [0, 'Amputação / não testável (0)']] },
      { l: '5b. Motor — braço direito (10 s)', o: [[0, 'Sem queda'], [1, 'Queda antes de 10 s, sem tocar a cama'], [2, 'Algum esforço contra gravidade'], [3, 'Sem esforço contra gravidade'], [4, 'Sem movimento'], [0, 'Amputação / não testável (0)']] },
      { l: '6a. Motor — perna esquerda (5 s)', o: [[0, 'Sem queda'], [1, 'Queda antes de 5 s, sem tocar a cama'], [2, 'Algum esforço contra gravidade'], [3, 'Sem esforço contra gravidade'], [4, 'Sem movimento'], [0, 'Amputação / não testável (0)']] },
      { l: '6b. Motor — perna direita (5 s)', o: [[0, 'Sem queda'], [1, 'Queda antes de 5 s, sem tocar a cama'], [2, 'Algum esforço contra gravidade'], [3, 'Sem esforço contra gravidade'], [4, 'Sem movimento'], [0, 'Amputação / não testável (0)']] },
      { l: '7. Ataxia de membros', o: [[0, 'Ausente'], [1, 'Em um membro'], [2, 'Em dois membros']] },
      { l: '8. Sensibilidade', o: [[0, 'Normal'], [1, 'Perda leve a moderada'], [2, 'Perda grave / total']] },
      { l: '9. Linguagem', o: [[0, 'Normal'], [1, 'Afasia leve a moderada'], [2, 'Afasia grave'], [3, 'Mutismo / afasia global']] },
      { l: '10. Disartria', o: [[0, 'Normal'], [1, 'Leve a moderada'], [2, 'Grave / ininteligível'], [0, 'Intubado / não testável (0)']] },
      { l: '11. Extinção / negligência', o: [[0, 'Ausente'], [1, 'Em uma modalidade'], [2, 'Em mais de uma modalidade / profunda']] }
    ],
    interp: (t) => {
      let g = t === 0 ? 'sem déficit' : t <= 4 ? 'AVC menor' : t <= 15 ? 'AVC moderado' : t <= 20 ? 'AVC moderado a grave' : 'AVC grave';
      let extra = t >= 6 ? ' NIHSS ≥ 6: maior chance de oclusão de grande vaso — pedir angioTC.' : '';
      return `NIHSS ${t} — ${g}.${extra}`;
    },
    fonte: 'Brott T et al., Stroke 1989; NIH Stroke Scale'
  },
  {
    id: 'abcd2', nome: 'ABCD² — risco de AVC após AIT', siglas: ['ABCD2', 'AIT', 'ataque isquêmico transitório'],
    tipo: 'soma',
    itens: [
      { l: 'Idade (Age)', o: [[0, '< 60 anos'], [1, '≥ 60 anos']] },
      { l: 'PA na avaliação (Blood pressure)', o: [[0, '< 140/90'], [1, '≥ 140/90']] },
      { l: 'Clínica', o: [[0, 'Outros sintomas'], [1, 'Alteração da fala sem fraqueza'], [2, 'Fraqueza unilateral']] },
      { l: 'Duração', o: [[0, '< 10 min'], [1, '10–59 min'], [2, '≥ 60 min']] },
      { l: 'Diabetes', o: [[0, 'Não'], [1, 'Sim']] }
    ],
    interp: (t) => {
      const r = t <= 3 ? 'baixo (~1% em 2 dias)' : t <= 5 ? 'moderado (~4,1% em 2 dias)' : 'alto (~8,1% em 2 dias)';
      return `ABCD² ${t} — risco ${r}.` + (t >= 4 ? ' Considerar AAS + clopidogrel por 21 dias e investigação rápida.' : '');
    },
    fonte: 'Johnston SC et al., Lancet 2007'
  },
  {
    id: 'ich', nome: 'ICH Score — hemorragia intraparenquimatosa', siglas: ['ICH', 'ICH score', 'HIP', 'AVCh'],
    tipo: 'soma',
    itens: [
      { l: 'Glasgow', o: [[0, '13–15'], [1, '5–12'], [2, '3–4']] },
      { l: 'Volume do hematoma (ABC/2)', o: [[0, '< 30 cm³'], [1, '≥ 30 cm³']] },
      { l: 'Inundação ventricular', o: [[0, 'Não'], [1, 'Sim']] },
      { l: 'Origem infratentorial', o: [[0, 'Não'], [1, 'Sim']] },
      { l: 'Idade', o: [[0, '< 80 anos'], [1, '≥ 80 anos']] }
    ],
    interp: (t) => {
      const m = [0, 13, 26, 72, 97, 100, 100][t];
      return `ICH Score ${t} — mortalidade em 30 dias ≈ ${m}% (coorte original). Não usar isoladamente para limitar suporte.`;
    },
    fonte: 'Hemphill JC et al., Stroke 2001'
  },
  {
    id: 'cam', nome: 'CAM — Confusion Assessment Method (delirium)', siglas: ['CAM', 'delirium', 'CAM-ICU'],
    tipo: 'cam',
    itens: [
      '1. Início agudo e curso flutuante',
      '2. Desatenção (ex.: falha nos meses do ano ao contrário)',
      '3. Pensamento desorganizado',
      '4. Alteração do nível de consciência (hiperalerta, sonolento, torporoso)'
    ],
    fonte: 'Inouye SK et al., Ann Intern Med 1990'
  },
  {
    id: 'meem', nome: 'Mini-Exame do Estado Mental (MEEM)', siglas: ['MEEM', 'Mini-mental', 'MMSE', 'cognição', 'demência'],
    tipo: 'soma',
    itens: [
      { l: 'Orientação temporal (dia da semana, dia, mês, ano, hora aproximada)', o: [5, 4, 3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Orientação espacial (local, instituição, bairro/rua, cidade, estado)', o: [5, 4, 3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Memória imediata (3 palavras)', extra: 'palavras', o: [3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Atenção e cálculo (100 − 7, cinco vezes)', o: [5, 4, 3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Evocação (3 palavras)', extra: 'palavras', o: [3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Nomeação (relógio e caneta)', o: [2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Repetição de frase', extra: 'frase', o: [1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Comando de 3 estágios', o: [3, 2, 1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Leitura ("Feche os olhos")', o: [1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Escrever uma frase', o: [1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Copiar o desenho (pentágonos)', o: [1, 0].map(n => [n, n + (n === 1 ? ' ponto' : ' pontos')]) },
      { l: 'Escolaridade (para o ponto de corte)', o: [[0, 'Analfabeto (corte 20)'], [0, '1–4 anos (corte 25)'], [0, '5–8 anos (corte 26,5)'], [0, '9–11 anos (corte 28)'], [0, '≥ 12 anos (corte 29)']], idx: true }
    ],
    interp: (t, v, idx) => {
      const cortes = [20, 25, 26.5, 28, 29];
      const c = cortes[idx[11] || 0];
      return `MEEM ${t}/30 — ponto de corte para a escolaridade: ${c}. ` + (t < c ? 'Abaixo do esperado: sugere comprometimento cognitivo (não usar em delirium agudo).' : 'Dentro do esperado para a escolaridade.');
    },
    fonte: 'Folstein MF et al., 1975; pontos de corte brasileiros: Brucki SMD et al., Arq Neuropsiquiatr 2003'
  },
  {
    id: 'rankin', nome: 'Escala de Rankin modificada (mRS)', siglas: ['Rankin', 'mRS', 'funcionalidade'],
    tipo: 'info',
    cab: ['Grau', 'Descrição'],
    linhas: [
      ['0', 'Sem sintomas'],
      ['1', 'Sintomas sem incapacidade significativa; realiza todas as atividades habituais'],
      ['2', 'Incapacidade leve; não realiza todas as atividades prévias, mas cuida de si sem ajuda'],
      ['3', 'Incapacidade moderada; precisa de alguma ajuda, mas anda sem auxílio'],
      ['4', 'Incapacidade moderada a grave; não anda sem ajuda e não cuida de si'],
      ['5', 'Incapacidade grave; acamado, incontinente, cuidados constantes'],
      ['6', 'Óbito']
    ],
    fonte: 'van Swieten JC et al., Stroke 1988'
  },
  {
    id: 'hunthess', nome: 'Hunt-Hess e WFNS — hemorragia subaracnoide', siglas: ['Hunt-Hess', 'Hunt e Hess', 'WFNS', 'HSA', 'Fisher'],
    tipo: 'info',
    cab: ['Grau', 'Hunt-Hess', 'WFNS'],
    linhas: [
      ['1', 'Assintomático ou cefaleia leve, rigidez de nuca leve', 'Glasgow 15, sem déficit motor'],
      ['2', 'Cefaleia moderada a grave, rigidez de nuca; só paresia de nervo craniano', 'Glasgow 13–14, sem déficit motor'],
      ['3', 'Sonolência, confusão ou déficit focal leve', 'Glasgow 13–14, com déficit motor'],
      ['4', 'Torpor, hemiparesia moderada a grave', 'Glasgow 7–12'],
      ['5', 'Coma profundo, descerebração', 'Glasgow 3–6']
    ],
    extra: {
      titulo: 'Fisher modificada (risco de vasoespasmo)',
      cab: ['Grau', 'TC'],
      linhas: [
        ['0', 'Sem HSA nem hemorragia intraventricular'],
        ['1', 'HSA fina, sem hemorragia intraventricular'],
        ['2', 'HSA fina, com hemorragia intraventricular'],
        ['3', 'HSA espessa, sem hemorragia intraventricular'],
        ['4', 'HSA espessa, com hemorragia intraventricular (maior risco)']
      ]
    },
    fonte: 'Hunt WE, Hess RM, 1968; WFNS 1988; Frontera JA et al., Neurosurgery 2006'
  },
  {
    id: 'forca', nome: 'Força muscular (MRC) e reflexos', siglas: ['MRC', 'força', 'grau de força', 'reflexos'],
    tipo: 'info',
    cab: ['Grau', 'Força (MRC)'],
    linhas: [
      ['5', 'Força normal'],
      ['4', 'Vence alguma resistência, mas menor que o normal'],
      ['3', 'Vence a gravidade, não vence resistência'],
      ['2', 'Movimento só sem gravidade (no plano do leito)'],
      ['1', 'Contração visível/palpável, sem movimento'],
      ['0', 'Sem contração']
    ],
    extra: {
      titulo: 'Reflexos profundos',
      cab: ['Grau', 'Descrição'],
      linhas: [
        ['0', 'Ausente'],
        ['1+', 'Hipoativo (só com reforço)'],
        ['2+', 'Normal'],
        ['3+', 'Vivo / aumentado, com difusão'],
        ['4+', 'Muito aumentado, com clônus']
      ]
    },
    fonte: 'Medical Research Council, 1976'
  }
];

// Sugestões para o MEEM. A primeira de cada lista é a da versão brasileira validada (Brucki 2003).
window.MEEM_PALAVRAS = [
  ['carro', 'vaso', 'tijolo'],
  ['sapato', 'banana', 'janela'],
  ['cadeira', 'limão', 'gato'],
  ['bola', 'caneca', 'árvore'],
  ['mesa', 'cavalo', 'chave'],
  ['pente', 'laranja', 'ônibus'],
  ['vela', 'peixe', 'escada'],
  ['livro', 'pato', 'colher'],
  ['panela', 'rosa', 'trem'],
  ['faca', 'sapo', 'chapéu'],
  ['relógio', 'uva', 'navio'],
  ['garfo', 'leão', 'sino']
];
window.MEEM_FRASES = [
  'Nem aqui, nem ali, nem lá.',
  'Nem hoje, nem amanhã, nem depois.',
  'Sem se, nem mas, nem porém.',
  'Nem cá, nem lá, nem acolá.',
  'Nem antes, nem durante, nem depois.'
];
