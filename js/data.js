// NeuroClinic — conteúdo clínico
// Cada protocolo: id, nome, siglas, cat, resumo, fluxo (passos), exames, meds, alertas, fontes, calc (opcional)
// Passo: { t: título, tipo: 'acao' | 'decisao' | 'alerta', itens: [..] }

window.PROTOCOLOS = [
  {
    id: 'avci',
    nome: 'AVC isquêmico agudo',
    siglas: ['AVC', 'AVCi', 'AVE', 'Código AVC', 'trombólise', 'trombectomia', 'déficit focal', 'AIT'],
    cat: 'PS',
    resumo: 'Déficit neurológico focal súbito. Tempo é cérebro: hora do último momento visto bem (LKW), glicemia, NIHSS, TC e decisão de reperfusão.',
    calc: 'trombolise',
    fluxo: [
      { t: '1. Reconhecer e acionar o Código AVC', tipo: 'acao', itens: [
        'Definir LKW: último momento em que o paciente foi visto bem (não é a hora em que foi encontrado).',
        'Glicemia capilar imediata (hipoglicemia imita AVC).',
        'ABC, sinais vitais, monitor, 2 acessos venosos. Não atrasar a imagem por exames laboratoriais.',
        'NIHSS (aba Escalas) e peso estimado.',
        'Classificação clínica de Bamford (TACS/PACS/LACS/POCS) — ajuda a prever o vaso: Escalas → Bamford.'
      ]},
      { t: '2. Imagem', tipo: 'acao', itens: [
        'TC de crânio sem contraste (meta porta-imagem ≤ 20–25 min).',
        'AngioTC de crânio e cervical se suspeita de oclusão de grande vaso (NIHSS ≥ 6, afasia, desvio do olhar, negligência). Não esperar creatinina.',
        'Perfusão por TC/RM se janela estendida (6–24 h ou acordou com o déficit).'
      ]},
      { t: 'Tem sangue na TC?', tipo: 'decisao', itens: [
        'SIM → protocolo AVC hemorrágico / HSA.',
        'NÃO → seguir para reperfusão.'
      ]},
      { t: '3. Trombólise IV (até 4,5 h do LKW)', tipo: 'acao', itens: [
        'Indicada se déficit incapacitante e sem contraindicação. Alteplase OU tenecteplase (equivalentes na diretriz AHA/ASA 2026).',
        'PA deve estar < 185/110 antes de iniciar.',
        '4,5–9 h ou AVC ao despertar: considerar se mismatch DWI-FLAIR na RM ou mismatch na perfusão (centro com protocolo).',
        'Oclusão de grande vaso sem acesso à trombectomia: a diretriz de 2026 permite estender a trombólise até 24 h com seleção por imagem de perfusão.',
        'Déficit incapacitante (ex.: afasia isolada, hemianopsia, perda da mão dominante) indica trombólise mesmo com NIHSS baixo.',
        'Calculadora de dose abaixo.'
      ]},
      { t: '4. Onde está a oclusão na angioTC? (tabela abaixo)', tipo: 'decisao', itens: [
        'ACI intracraniana ou M1 → trombectomia (até 24 h, com seleção por imagem após 6 h). Acionar o centro de referência sem esperar a resposta da trombólise.',
        'Basilar → trombectomia até 24 h (benefício nos estudos com NIHSS ≥ 10).',
        'M2 proximal dominante → trombectomia razoável até 6 h em casos selecionados.',
        'M2 não dominante, M3/M4, ACA ou ACP (vasos médios e distais) → trombectomia NÃO recomendada: trombólise IV se elegível + cuidados de unidade de AVC.',
        'Sem oclusão visível → cuidados de unidade de AVC.',
        'Veja os segmentos no Mapa do AVC → aba Vasos.'
      ]},
      { t: '5. Pressão arterial', tipo: 'acao', itens: [
        'Antes da trombólise: < 185/110. Após: < 180/105 nas primeiras 24 h.',
        'Não reduzir PAS intensivamente (< 140) após trombólise — sem benefício.',
        'Sem reperfusão: tratar só se > 220/120 (reduzir ~15% nas primeiras 24 h).'
      ]},
      { t: '6. Primeiras 24–48 h (enfermaria / UAVC)', tipo: 'acao', itens: [
        'Pós-trombólise: sem antitrombóticos por 24 h; TC de controle em 24 h; NIHSS e sinais vitais seriados (15/15 min na 1ª e 2ª h, 30/30 até 6 h, depois 1/1 h).',
        'Piora neurológica, cefaleia, vômitos ou HAS súbita pós-trombólise → parar infusão e TC urgente.',
        'Glicemia alvo 140–180; tratar febre; cabeceira conforme tolerância.',
        'Teste de deglutição antes de qualquer VO.',
        'Profilaxia de TVP: compressão pneumática intermitente.',
        'Sem trombólise: AAS 160–325 mg em 24–48 h.',
        'AVC menor (NIHSS ≤ 3) ou AIT de alto risco (ABCD² ≥ 4): AAS + clopidogrel por 21 dias.',
        'Investigação etiológica (idealmente em até 48 h): ECG/Holter (FA), ecocardiograma, Doppler de carótidas/angioTC, perfil lipídico, HbA1c.',
        'Classifique a causa pelo TOAST (Escalas → TOAST): a prevenção secundária muda conforme a etiologia.'
      ]}
    ],
    contra: [
      'Hemorragia na TC ou hipodensidade extensa já estabelecida',
      'AVC isquêmico ou TCE grave nos últimos 3 meses',
      'Neurocirurgia intracraniana/medular nos últimos 3 meses',
      'Hemorragia intracraniana prévia; HSA',
      'Sangramento gastrointestinal nos últimos 21 dias',
      'Plaquetas < 100.000, INR > 1,7, TTPa prolongado',
      'HBPM em dose plena nas últimas 24 h; DOAC nas últimas 48 h (salvo exames específicos normais)',
      'Neoplasia intracraniana intra-axial; endocardite infecciosa; dissecção de aorta',
      'PA persistente > 185/110 apesar do tratamento',
      'Glicemia < 50 mg/dL (corrigir e reavaliar)'
    ],
    tabela: {
      titulo: 'Onde está o trombo? Segmento × trombectomia (AHA/ASA 2026)',
      cards: true,
      cab: ['Oclusão', 'O que é', 'Trombectomia'],
      linhas: [
        ['ACI intracraniana / M1', 'M1: da origem da ACM até a bifurcação (segmento horizontal; dá as lenticuloestriadas)', 'RECOMENDADA. 0–6 h: NIHSS ≥ 6, Rankin prévio 0–1, ASPECTS ≥ 3. 6–24 h: seleção por imagem; ASPECTS 3–5 se < 80 anos e sem efeito de massa. ASPECTS 0–2 até 6 h: razoável em casos selecionados.'],
        ['Basilar', 'Tronco único formado pelas duas vertebrais', 'RECOMENDADA até 24 h (estudos com NIHSS ≥ 10).'],
        ['M2 proximal dominante', 'Divisão principal da ACM sobre a ínsula (a que irriga a maior parte do território)', 'Razoável até 6 h se Rankin 0–1, NIHSS ≥ 6 e ASPECTS ≥ 6 (benefício incerto).'],
        ['M2 não dominante ou codominante, M3, M4', 'M3: sobre o opérculo; M4: ramos corticais', 'NÃO recomendada (ESCAPE-MeVO e DISTAL, 2025: sem benefício e mais complicações).'],
        ['ACA (A1/A2) e ACP (P1/P2)', 'A1/P1: antes das comunicantes; A2/P2: depois', 'NÃO recomendada (vasos médios e distais).']
      ]
    },
    exames: ['Glicemia capilar', 'TC de crânio sem contraste', 'AngioTC crânio e cervical', 'Hemograma, plaquetas', 'TP/INR, TTPa', 'Função renal, eletrólitos', 'Troponina, ECG', 'β-hCG se idade fértil'],
    meds: [
      { n: 'Alteplase', d: '0,9 mg/kg (máx. 90 mg): 10% em bolus em 1 min + restante em 60 min', o: 'Frasco 50 mg/50 mL (1 mg/mL).' },
      { n: 'Tenecteplase', d: '0,25 mg/kg (máx. 25 mg) em bolus único IV', o: 'Diluição habitual 5 mg/mL. Conferir apresentação disponível.' },
      { n: 'Metoprolol', d: '5 mg IV lento, a cada 5–10 min (até 15 mg)', o: 'Evitar se FC < 60, BAV, broncoespasmo, IC descompensada.' },
      { n: 'Nitroprussiato de sódio', d: '0,25–0,5 mcg/kg/min, titular a cada 5 min', o: 'Bomba de infusão, proteger da luz. Opção quando labetalol/nicardipina indisponíveis.' },
      { n: 'AAS', d: '160–325 mg VO/SNE (ataque), depois 100 mg/dia', o: 'Se não trombolisado; após trombólise só depois de 24 h e TC de controle.' },
      { n: 'Clopidogrel', d: '300–600 mg ataque, depois 75 mg/dia (DAPT por 21 dias)', o: 'AVC menor ou AIT de alto risco.' }
    ],
    alertas: ['Angioedema orolingual pós-alteplase (mais comum com IECA): suspender, anti-histamínico, corticoide, avaliar via aérea.'],
    fontes: ['AHA/ASA 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke (Prabhakaran et al., Stroke 2026)', 'ESCAPE-MeVO (Goyal et al., NEJM 2025) e DISTAL (Psychogios et al., NEJM 2025): trombectomia em oclusões de vasos médios/distais', 'PCDT AVC Isquêmico Agudo — Ministério da Saúde/Conitec 2022']
  },

  {
    id: 'hip',
    nome: 'AVC hemorrágico (hemorragia intraparenquimatosa)',
    siglas: ['AVCh', 'HIP', 'hemorragia cerebral', 'hematoma'],
    cat: 'PS',
    resumo: 'Sangue no parênquima na TC. Prioridades: PA, reverter anticoagulação, avaliar neurocirurgia.',
    fluxo: [
      { t: '1. Confirmar e estimar gravidade', tipo: 'acao', itens: [
        'TC: localização, volume (ABC/2 em cm³), extensão ventricular, hidrocefalia.',
        'Glasgow e ICH Score (aba Escalas).',
        'AngioTC se suspeita de causa secundária: jovem, lobar, sem HAS, HSA associada.'
      ]},
      { t: '2. Pressão arterial', tipo: 'acao', itens: [
        'PAS 150–220: alvo ~140 (faixa 130–150), iniciar em até 2 h, de forma suave e sustentada.',
        'Evitar queda abaixo de 130 e grandes oscilações.'
      ]},
      { t: '3. Reverter anticoagulação (urgente)', tipo: 'acao', itens: [
        'Varfarina: CCP 4 fatores + vitamina K 10 mg IV.',
        'Dabigatrana: idarucizumabe 5 g IV.',
        'Anti-Xa (rivaroxabana, apixabana): andexanete alfa se disponível ou CCP 50 UI/kg.',
        'Heparina não fracionada: protamina 1 mg para cada 100 UI das últimas 2–3 h.',
        'Antiplaquetários: não transfundir plaquetas de rotina.'
      ]},
      { t: 'Indicação neurocirúrgica?', tipo: 'decisao', itens: [
        'Hematoma cerebelar > 3 cm, compressão de tronco ou hidrocefalia → cirurgia.',
        'Hidrocefalia / rebaixamento → derivação ventricular externa.',
        'Lobar volumoso com piora → discutir com neurocirurgia.'
      ]},
      { t: '4. Cuidados', tipo: 'acao', itens: [
        'Cabeceira 30°, normoglicemia, normotermia, sódio normal.',
        'Compressão pneumática desde a admissão; HBPM profilática após 24–48 h se hematoma estável.',
        'Não usar anticonvulsivante profilático; tratar crise se ocorrer.',
        'TC de controle se piora clínica (expansão do hematoma é mais comum nas primeiras 24 h).'
      ]}
    ],
    exames: ['TC de crânio', 'AngioTC (se suspeita secundária)', 'Hemograma, plaquetas', 'TP/INR, TTPa, fibrinogênio', 'Função renal, eletrólitos, glicemia', 'Tipagem sanguínea'],
    meds: [
      { n: 'Vitamina K', d: '10 mg IV lento', o: 'Junto com CCP na reversão de varfarina.' },
      { n: 'Complexo protrombínico (CCP 4F)', d: '25–50 UI/kg conforme INR (anti-Xa: 50 UI/kg)', o: 'Preferir ao plasma.' },
      { n: 'Idarucizumabe', d: '5 g IV (2 × 2,5 g)', o: 'Reversão específica da dabigatrana.' },
      { n: 'Protamina', d: '1 mg / 100 UI de HNF (máx. 50 mg)', o: 'Para HBPM: 1 mg / 1 mg de enoxaparina (reversão parcial).' },
      { n: 'Manitol 20%', d: '0,5–1 g/kg IV em 15–20 min', o: 'Ponte em sinais de herniação.' }
    ],
    fontes: ['AHA/ASA 2022 Guideline for the Management of Spontaneous Intracerebral Hemorrhage (Greenberg et al., Stroke 2022)']
  },

  {
    id: 'hsa',
    nome: 'Hemorragia subaracnoide',
    siglas: ['HSA', 'aneurisma', 'cefaleia em trovoada', 'thunderclap', 'pior cefaleia da vida'],
    cat: 'PS',
    resumo: 'Cefaleia súbita e intensa ("pior da vida"), atinge o pico em < 1 min. Não pode passar.',
    fluxo: [
      { t: '1. Diagnóstico', tipo: 'acao', itens: [
        'TC de crânio sem contraste: sensibilidade próxima de 100% nas primeiras 6 h.',
        'TC normal e > 6 h do início → punção lombar (xantocromia, hemácias que não clareiam).',
        'Confirmada → angioTC (ou angiografia) para localizar aneurisma.'
      ]},
      { t: '2. Graduar', tipo: 'acao', itens: ['Hunt-Hess, WFNS e Fisher modificada (aba Escalas).'] },
      { t: '3. Conduta inicial', tipo: 'acao', itens: [
        'Acionar neurocirurgia / neurorradiologia: tratar o aneurisma precocemente (ideal < 24 h).',
        'PAS < 160 até o aneurisma ser tratado.',
        'Nimodipino 60 mg VO/SNE 4/4 h por 21 dias.',
        'Euvolemia, analgesia, antiemético, reverter anticoagulação.',
        'Ácido tranexâmico não é recomendado de rotina.'
      ]},
      { t: '4. Complicações (vigiar)', tipo: 'alerta', itens: [
        'Ressangramento (maior risco nas primeiras 24 h).',
        'Hidrocefalia aguda → rebaixamento → DVE.',
        'Vasoespasmo / isquemia tardia: dias 3–14 (novo déficit, queda do Glasgow).',
        'Hiponatremia (SIADH ou perda cerebral de sal) — não restringir água sem diferenciar.',
        'Crises convulsivas; arritmias e miocardiopatia de estresse.'
      ]}
    ],
    exames: ['TC de crânio', 'Punção lombar (se TC negativa > 6 h)', 'AngioTC crânio', 'Hemograma, coagulograma', 'Sódio seriado', 'ECG, troponina'],
    meds: [
      { n: 'Nimodipino', d: '60 mg VO/SNE 4/4 h por 21 dias', o: 'Se hipotensão: 30 mg 2/2 h.' },
      { n: 'Analgesia', d: 'Dipirona 1 g IV 6/6 h ± opioide', o: 'Evitar AINE antes do tratamento do aneurisma.' }
    ],
    fontes: ['AHA/ASA 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage (Hoh et al., Stroke 2023)']
  },

  {
    id: 'eme',
    nome: 'Crise convulsiva e estado de mal epiléptico',
    siglas: ['EME', 'estado de mal', 'crise convulsiva', 'convulsão', 'epilepsia', 'status epilepticus', 'crise epiléptica'],
    cat: 'PS',
    resumo: 'Estado de mal = crise ≥ 5 min ou crises repetidas sem recuperação entre elas. Tratar por tempo, não esperar.',
    calc: 'eme',
    fluxo: [
      { t: '0–5 min: estabilizar', tipo: 'acao', itens: [
        'ABC, O₂, decúbito lateral, monitor, oximetria, cronometrar a crise.',
        'Glicemia capilar: < 70 → tiamina 100–500 mg IV + glicose 50% 50 mL IV.',
        'Acesso venoso e coletar exames (abaixo).'
      ]},
      { t: '5–20 min: benzodiazepínico (1ª linha)', tipo: 'acao', itens: [
        'Diazepam 0,15–0,2 mg/kg IV (máx. 10 mg/dose) — pode repetir 1× após 5 min.',
        'Sem acesso: midazolam 10 mg IM (> 40 kg) ou 5 mg (13–40 kg).',
        'Lorazepam 0,1 mg/kg IV (máx. 4 mg), se disponível.',
        'No máximo 2 doses de benzodiazepínico.'
      ]},
      { t: '20–40 min: 2ª linha (escolher 1)', tipo: 'acao', itens: [
        'Levetiracetam, valproato e fosfenitoína tiveram eficácia semelhante (estudo ESETT).',
        'Levetiracetam 60 mg/kg (máx. 4.500 mg) em 10–15 min — melhor perfil de efeitos adversos.',
        'Fenitoína 20 mg/kg, ≤ 50 mg/min, só em SF 0,9%, com monitor (hipotensão, arritmia).',
        'Valproato 40 mg/kg (máx. 3.000 mg) em 10 min — evitar em hepatopatia, gestação, doença mitocondrial.',
        'Fenobarbital 15–20 mg/kg a 50–100 mg/min — risco de depressão respiratória.'
      ]},
      { t: 'Crise continua após 40 min? (refratário)', tipo: 'decisao', itens: [
        'SIM → IOT + infusão contínua (midazolam ou propofol), UTI e EEG contínuo. Acionar neurologia.',
        'NÃO, mas não acorda em 20–30 min → EEG (pensar em estado de mal não convulsivo).'
      ]},
      { t: 'Investigar a causa', tipo: 'acao', itens: [
        'TC de crânio após estabilizar.',
        'Febre, imunossupressão ou meningismo → punção lombar (ver Meningite).',
        'Revisar adesão / nível sérico da droga, álcool, drogas, medicações que baixam o limiar (tramadol, bupropiona, carbapenêmicos, cefepima).'
      ]},
      { t: 'Primeira crise isolada, já recuperado', tipo: 'acao', itens: [
        'Exame neurológico, glicemia, eletrólitos (Na, Ca, Mg), TC de crânio.',
        'EEG e RM de crânio (podem ser ambulatoriais).',
        'Nem toda 1ª crise precisa de anticonvulsivante — discutir com a neuro.',
        'Orientar: não dirigir, não nadar sozinho, evitar alturas.'
      ]}
    ],
    exames: ['Glicemia capilar', 'Eletrólitos (Na, K, Ca, Mg, P)', 'Função renal e hepática', 'Gasometria, lactato, CPK', 'Hemograma', 'Nível sérico de anticonvulsivante', 'Toxicológico, etanol', 'β-hCG', 'TC de crânio', 'EEG'],
    meds: [
      { n: 'Diazepam', d: '0,15–0,2 mg/kg IV (máx. 10 mg), repetir 1× em 5 min', o: 'Não usar IM (absorção errática).' },
      { n: 'Midazolam', d: '10 mg IM (> 40 kg); 0,2 mg/kg IV/IM', o: 'Refratário: 0,2 mg/kg bolus + 0,05–2 mg/kg/h.' },
      { n: 'Levetiracetam', d: '60 mg/kg IV (máx. 4.500 mg) em 10–15 min', o: 'Ajustar manutenção pela função renal.' },
      { n: 'Fenitoína', d: '20 mg/kg IV, ≤ 50 mg/min (idoso/cardiopata ≤ 25 mg/min)', o: 'Só SF 0,9%. Manutenção 100 mg 8/8 h.' },
      { n: 'Fosfenitoína', d: '20 mg EF/kg IV (máx. 1.500 mg EF), até 150 mg EF/min', o: '' },
      { n: 'Valproato', d: '40 mg/kg IV (máx. 3.000 mg) em 10 min', o: '' },
      { n: 'Fenobarbital', d: '15–20 mg/kg IV a 50–100 mg/min', o: 'Depressão respiratória e hipotensão.' },
      { n: 'Propofol', d: '1–2 mg/kg bolus + 20–200 mcg/kg/min', o: 'Refratário, em IOT. Cuidado com síndrome de infusão do propofol.' }
    ],
    fontes: ['AES 2016 Guideline: Treatment of Convulsive Status Epilepticus (Glauser et al., Epilepsy Curr 2016)', 'ESETT — Kapur et al., NEJM 2019', 'Neurocritical Care Society Guideline 2012']
  },

  {
    id: 'coma',
    figuras: ['pupilas', 'posturas'],
    nome: 'Rebaixamento do nível de consciência',
    siglas: ['RNC', 'rebaixamento', 'coma', 'sonolência', 'torpor', 'alteração do nível de consciência', 'HIC', 'herniação'],
    cat: 'Enfermaria/PS',
    resumo: 'Primeiro tratar o que mata rápido (via aérea, glicose, herniação). Depois separar: tem sinal focal ou não?',
    fluxo: [
      { t: '1. Estabilizar', tipo: 'acao', itens: [
        'ABC, sinais vitais, oximetria, glicemia capilar.',
        'Glasgow ≤ 8 sem proteção de via aérea → considerar IOT.',
        'Tiamina 100–500 mg IV antes ou junto da glicose (etilista, desnutrido, vômitos).',
        'Suspeita de opioide (miose + bradipneia) → naloxona 0,4–2 mg IV.'
      ]},
      { t: '2. Exame neurológico dirigido', tipo: 'acao', itens: [
        'Glasgow (com resposta pupilar).',
        'Pupilas: tamanho, simetria, fotorreação.',
        'Movimentos oculares: desvio do olhar, oculocefálico (olhos de boneca).',
        'Reflexos de tronco: corneopalpebral, tosse.',
        'Padrão respiratório, sinais focais, meningismo, sinal de Babinski.'
      ]},
      { t: 'Sinal focal, anisocoria ou herniação?', tipo: 'decisao', itens: [
        'SIM → TC de crânio urgente (estrutural: AVC, hematoma, tumor, abscesso).',
        'NÃO → pensar em causa metabólica, tóxica, infecciosa ou crise (ver passo 4).'
      ]},
      { t: '3. Hipertensão intracraniana / herniação', tipo: 'alerta', itens: [
        'Sinais: midríase unilateral, tríade de Cushing (HAS + bradicardia + respiração irregular), postura em descerebração.',
        'Cabeceira 30°, cabeça centrada, evitar hipotensão e hipóxia.',
        'Manitol 20% 0,5–1 g/kg IV ou salina hipertônica.',
        'Hiperventilação breve (PaCO₂ 30–35) só como ponte.',
        'Neurocirurgia imediata.'
      ]},
      { t: '4. Sem focal: investigar', tipo: 'acao', itens: [
        'Glicemia, Na, Ca, função renal e hepática, amônia, gasometria, TSH, cortisol.',
        'Toxicológico; revisar prescrição (benzodiazepínicos, opioides, antipsicóticos).',
        'Febre ou meningismo → hemoculturas, ATB e punção lombar.',
        'EEG se suspeita de estado de mal não convulsivo.',
        'Mnemônico AEIOU-TIPS: Álcool, Encefalopatia/Eletrólitos, Insulina, Opioides/O₂, Uremia, Trauma/Temperatura, Infecção, Psiquiátrico/Porfiria, Shock/Stroke/Seizure.'
      ]}
    ],
    exames: ['Glicemia capilar', 'Eletrólitos (Na, Ca, Mg)', 'Função renal e hepática', 'Amônia', 'Gasometria arterial', 'Hemograma, PCR', 'TSH, cortisol', 'Toxicológico', 'Hemoculturas', 'TC de crânio', 'Punção lombar', 'EEG'],
    meds: [
      { n: 'Tiamina', d: '100–500 mg IV (Wernicke: 500 mg IV 8/8 h por 3 dias)', o: 'Antes da glicose em risco nutricional.' },
      { n: 'Glicose 50%', d: '50 mL IV (25 g)', o: 'Se glicemia < 70.' },
      { n: 'Naloxona', d: '0,4–2 mg IV, repetir a cada 2–3 min', o: 'Meia-vida curta: pode precisar de infusão.' },
      { n: 'Manitol 20%', d: '0,5–1 g/kg IV em 15–20 min', o: 'Sonda vesical; monitorar osmolaridade.' },
      { n: 'NaCl 3%', d: '150–250 mL IV em 15–20 min', o: 'Alternativa ao manitol, útil se hipotensão.' }
    ],
    fontes: ['Plum and Posner\'s Diagnosis of Stupor and Coma, 5ª ed.', 'Neurocritical Care Society — ENLS (Emergency Neurological Life Support) protocols']
  },

  {
    id: 'cefaleia',
    nome: 'Cefaleia no PS',
    siglas: ['cefaleia', 'dor de cabeça', 'enxaqueca', 'migrânea', 'SNOOP', 'cefaleia em salvas', 'arterite temporal'],
    cat: 'PS',
    resumo: 'A tarefa no PS é achar a cefaleia secundária. Use os sinais de alarme (SNOOP4) para decidir imagem e punção.',
    fluxo: [
      { t: '1. Sinais de alarme — SNOOP4', tipo: 'alerta', itens: [
        'S — Sintomas sistêmicos: febre, perda de peso, câncer, HIV, imunossupressão.',
        'N — Neurológicos: déficit focal, confusão, crise, papiledema.',
        'O — Onset: início súbito (trovoada, pico < 1 min).',
        'O — Older: cefaleia nova após os 50 anos.',
        'P — Padrão mudou / progressiva; Posicional; Precipitada por Valsalva/esforço; Papiledema.',
        'Também: gestação/puerpério, trauma, uso de anticoagulante.'
      ]},
      { t: 'Algum sinal de alarme?', tipo: 'decisao', itens: [
        'SIM → investigar (passo 2).',
        'NÃO e padrão típico de enxaqueca/tensional → tratar (passo 3).'
      ]},
      { t: '2. Investigação dirigida', tipo: 'acao', itens: [
        'Trovoada → TC; se negativa e > 6 h → punção lombar (ver HSA). Pensar em vasoconstrição reversível e dissecção.',
        'Febre + meningismo → ver Meningite.',
        '> 50 anos + claudicação de mandíbula / alteração visual → VHS e PCR; suspeita de arterite temporal → prednisona 1 mg/kg já (antes da biópsia); perda visual → pulsoterapia.',
        'Gestante/puérpera, uso de ACO, trombofilia, papiledema → angioTC ou RM venosa (trombose venosa cerebral).',
        'Imunossuprimido → TC/RM com contraste + LCR.'
      ]},
      { t: '3. Tratamento da crise de enxaqueca no PS', tipo: 'acao', itens: [
        'Dipirona 1 g IV e/ou AINE (cetorolaco 30 mg IV).',
        'Metoclopramida 10 mg IV (ou clorpromazina 0,1 mg/kg IV com hidratação).',
        'Dexametasona 10 mg IV reduz recorrência em 72 h.',
        'Sumatriptano 6 mg SC (contraindicado em coronariopatia, HAS não controlada).',
        'Evitar opioides.'
      ]},
      { t: 'Cefaleia em salvas', tipo: 'acao', itens: ['O₂ 100% 12–15 L/min em máscara não reinalante por 15 min; sumatriptano 6 mg SC.'] }
    ],
    exames: ['TC de crânio (se alarme)', 'Punção lombar (se indicada)', 'VHS e PCR (> 50 anos)', 'AngioTC / venoTC', 'RM de crânio'],
    meds: [
      { n: 'Dipirona', d: '1 g IV', o: '' },
      { n: 'Cetorolaco', d: '30 mg IV', o: 'Evitar em DRC, sangramento, gestação no 3º tri.' },
      { n: 'Metoclopramida', d: '10 mg IV lento', o: 'Acatisia: difenidramina 25 mg.' },
      { n: 'Clorpromazina', d: '0,1 mg/kg IV (máx. 25 mg) com 500 mL SF', o: 'Hipotensão.' },
      { n: 'Dexametasona', d: '10 mg IV dose única', o: 'Reduz recorrência.' },
      { n: 'Sumatriptano', d: '6 mg SC', o: '' }
    ],
    fontes: ['Do TP et al. Red and orange flags for secondary headaches (SNNOOP10), Neurology 2019', 'AHS 2021 consensus statement / ACEP clinical policy on acute headache 2019']
  },

  {
    id: 'meningite',
    nome: 'Meningite bacteriana e encefalite',
    siglas: ['meningite', 'encefalite', 'LCR', 'punção lombar', 'líquor', 'HSV', 'aciclovir', 'rigidez de nuca'],
    cat: 'PS',
    resumo: 'Febre + cefaleia + rigidez de nuca ou alteração de consciência. Antibiótico e dexametasona não podem esperar a TC.',
    fluxo: [
      { t: '1. Suspeitou → hemoculturas', tipo: 'acao', itens: ['Colher 2 pares de hemoculturas imediatamente.'] },
      { t: 'Precisa de TC antes da punção?', tipo: 'decisao', itens: [
        'SIM se: imunossupressão, doença prévia do SNC, crise convulsiva nova, papiledema, rebaixamento de consciência ou déficit focal.',
        '→ Nesses casos: dexametasona + ATB ANTES da TC, depois TC e então punção.',
        'NÃO → punção lombar imediata, depois dexametasona + ATB (em até 1 h).'
      ]},
      { t: '2. Tratamento empírico (adulto)', tipo: 'acao', itens: [
        'Dexametasona 10 mg IV 6/6 h por 4 dias — antes ou junto da 1ª dose de ATB.',
        'Ceftriaxona 2 g IV 12/12 h + vancomicina 15–20 mg/kg IV 8–12/12 h.',
        '+ Ampicilina 2 g IV 4/4 h se > 50 anos, imunossuprimido, gestante, etilista (Listeria).',
        'Pós-neurocirurgia/derivação: vancomicina + cefepima ou meropenem.'
      ]},
      { t: '3. Encefalite?', tipo: 'decisao', itens: [
        'Alteração de comportamento, crise, déficit focal, febre → aciclovir 10 mg/kg IV 8/8 h (ajustar à função renal) até PCR para HSV no LCR negativa.'
      ]},
      { t: '4. Medidas de saúde pública', tipo: 'acao', itens: [
        'Precaução para gotículas nas primeiras 24 h de ATB (meningococo, Haemophilus).',
        'Notificação compulsória imediata.',
        'Quimioprofilaxia de contatos íntimos (meningococo): rifampicina 600 mg 12/12 h por 2 dias ou ciprofloxacino 500 mg VO dose única.'
      ]}
    ],
    tabela: {
      titulo: 'Interpretação do LCR',
      cab: ['', 'Células', 'Glicose', 'Proteína'],
      linhas: [
        ['Normal', '< 5 (linfócitos)', '> 60% da sérica', '< 45 mg/dL'],
        ['Bacteriana', '> 1.000, neutrófilos', '< 40 ou razão < 0,4', 'Muito alta'],
        ['Viral', '10–500, linfócitos', 'Normal', 'Normal / leve ↑'],
        ['Tuberculose / fúngica', '50–500, linfócitos', 'Baixa', 'Muito alta'],
        ['HSV', 'Linfócitos ± hemácias', 'Normal', 'Leve ↑']
      ]
    },
    exames: ['Hemoculturas', 'TC de crânio (se indicada)', 'LCR: citologia, bioquímica, Gram, cultura, látex/PCR, tinta da China/antígeno criptocócico, PCR HSV', 'Hemograma, PCR, procalcitonina', 'Glicemia (para razão LCR/soro)', 'Anti-HIV'],
    meds: [
      { n: 'Dexametasona', d: '0,15 mg/kg (10 mg) IV 6/6 h por 4 dias', o: 'Suspender se não for pneumocócica/bacteriana.' },
      { n: 'Ceftriaxona', d: '2 g IV 12/12 h', o: '' },
      { n: 'Vancomicina', d: '15–20 mg/kg IV 8–12/12 h (ataque 25–30 mg/kg se grave)', o: 'Nível sérico; função renal.' },
      { n: 'Ampicilina', d: '2 g IV 4/4 h', o: 'Cobertura de Listeria.' },
      { n: 'Aciclovir', d: '10 mg/kg IV 8/8 h', o: 'Hidratar; ajustar à função renal.' }
    ],
    fontes: ['IDSA Practice Guidelines for Bacterial Meningitis (Tunkel et al., 2004) e Healthcare-Associated Ventriculitis and Meningitis (2017)', 'ESCMID Guideline: diagnosis and treatment of acute bacterial meningitis (2016)', 'Guia de Vigilância em Saúde — Ministério da Saúde']
  },

  {
    id: 'vertigem',
    figuras: ['dixhallpike'],
    videos: [['Teste HINTS (head impulse, nistagmo, skew)', 'HINTS exam head impulse test nystagmus skew'], ['Manobra de Dix-Hallpike', 'manobra de Dix-Hallpike'], ['Manobra de Epley', 'manobra de Epley VPPB']],
    nome: 'Vertigem aguda (central × periférica)',
    siglas: ['vertigem', 'tontura', 'HINTS', 'VPPB', 'neurite vestibular', 'Dix-Hallpike', 'Epley', 'AVC de fossa posterior'],
    cat: 'PS',
    resumo: 'O perigo é o AVC de fossa posterior, e a TC quase não ajuda. O exame à beira do leito (HINTS) é mais sensível que a RM nas primeiras 24–48 h.',
    fluxo: [
      { t: '1. Classificar pelo padrão temporal', tipo: 'decisao', itens: [
        'Episódica + gatilho posicional (segundos) → VPPB: fazer Dix-Hallpike; tratar com manobra de Epley.',
        'Episódica espontânea (minutos a horas) → migrânea vestibular, Ménière, AIT vertebrobasilar.',
        'Contínua aguda (dias) com nistagmo, náusea, instabilidade → neurite vestibular × AVC: aplicar HINTS.'
      ]},
      { t: '2. HINTS (só na síndrome vestibular aguda contínua com nistagmo)', tipo: 'acao', itens: [
        'Head Impulse: rodar a cabeça rápido com o olhar fixo no examinador. Sacada corretiva = periférico. Teste NORMAL = preocupante (central).',
        'Nistagmo: horizontal, unidirecional, que piora olhando para o lado da fase rápida = periférico. Muda de direção, vertical ou torcional puro = central.',
        'Test of Skew: cobrir/descobrir cada olho. Desvio vertical de correção = central.',
        'Qualquer achado central (mnemônico INFARCT: Impulse Normal, Fast-phase Alternating, Refixation on Cover Test) → tratar como AVC.',
        'HINTS+: perda auditiva súbita nova também sugere AVC (artéria cerebelar anteroinferior).'
      ]},
      { t: 'Sinais de alarme', tipo: 'alerta', itens: [
        'Não consegue sentar ou andar sem apoio (ataxia de tronco).',
        'Diplopia, disartria, disfagia, déficit motor/sensitivo, síndrome de Horner.',
        'Cefaleia occipital ou cervicalgia (dissecção vertebral).',
        'Fatores de risco vascular importantes.'
      ]},
      { t: '3. Imagem', tipo: 'acao', itens: [
        'TC tem baixa sensibilidade para fossa posterior.',
        'RM com difusão é o exame de escolha (pode ser falso negativa nas primeiras 24–48 h).',
        'AngioTC/angioRM se suspeita de dissecção ou oclusão basilar.'
      ]},
      { t: '4. Tratamento sintomático', tipo: 'acao', itens: [
        'Dimenidrinato 50 mg IV ou meclizina 25 mg VO; ondansetrona 4–8 mg IV.',
        'Supressores vestibulares por no máximo 2–3 dias (atrasam a compensação).',
        'VPPB: manobra de reposicionamento, sem medicação de rotina.'
      ]}
    ],
    exames: ['Glicemia', 'ECG', 'RM de crânio com difusão (se suspeita central)', 'AngioTC / angioRM (dissecção, basilar)', 'Audiometria (ambulatorial)'],
    meds: [
      { n: 'Dimenidrinato', d: '50 mg IV lento ou 50–100 mg VO 6/6 h', o: 'Sonolência; evitar em idoso.' },
      { n: 'Meclizina', d: '25 mg VO 8/8 h', o: '' },
      { n: 'Ondansetrona', d: '4–8 mg IV', o: 'QT longo.' }
    ],
    fontes: ['Kattah JC et al. HINTS to diagnose stroke in the acute vestibular syndrome, Stroke 2009', 'Edlow JA et al. Guidelines for reasonable and appropriate care in the ED 3 (GRACE-3): Acute dizziness and vertigo, Acad Emerg Med 2023']
  },

  {
    id: 'fraqueza',
    videos: [['Teste do gelo na miastenia', 'ice pack test myasthenia ptosis']],
    nome: 'Fraqueza aguda (medula, Guillain-Barré, miastenia)',
    siglas: ['fraqueza', 'tetraparesia', 'paraparesia', 'SGB', 'Guillain-Barré', 'miastenia', 'crise miastênica', 'compressão medular', 'mielopatia'],
    cat: 'Enfermaria/PS',
    resumo: 'Primeiro localizar: cérebro, medula, nervo, junção neuromuscular ou músculo. Depois vigiar a respiração.',
    fluxo: [
      { t: '1. Localizar a lesão', tipo: 'decisao', itens: [
        'Hemiparesia + face/linguagem → encéfalo (ver AVC).',
        'Paraparesia/tetraparesia + nível sensitivo + retenção urinária → medula: RM urgente.',
        'Fraqueza ascendente simétrica + arreflexia ± parestesias → Guillain-Barré.',
        'Ptose, diplopia, fraqueza que piora com o esforço, sem alteração sensitiva → miastenia.',
        'Fraqueza proximal + CPK alta → miopatia. Pensar também em hipocalemia, hipofosfatemia, botulismo.'
      ]},
      { t: 'Compressão medular (ex.: neoplásica)', tipo: 'alerta', itens: [
        'RM de toda a coluna urgente.',
        'Dexametasona 10 mg IV, depois 4 mg 6/6 h.',
        'Neurocirurgia e radioterapia de urgência.'
      ]},
      { t: '2. Guillain-Barré', tipo: 'acao', itens: [
        'LCR: dissociação proteíno-citológica (proteína ↑, células normais) — pode ser normal na 1ª semana.',
        'Eletroneuromiografia.',
        'Medir CVF à beira do leito a cada 4–6 h. Regra 20/30/40: CVF < 20 mL/kg, PImáx menos negativa que −30 cmH₂O, PEmáx < 40 cmH₂O → UTI / IOT.',
        'Vigiar disautonomia (arritmia, oscilação de PA) e disfagia.',
        'Tratamento: imunoglobulina IV 0,4 g/kg/dia por 5 dias OU plasmaférese. Corticoide NÃO funciona.'
      ]},
      { t: '3. Miastenia / crise miastênica', tipo: 'acao', itens: [
        'Teste do gelo na ptose (2 min) ajuda à beira do leito.',
        'Crise (insuficiência respiratória ou bulbar) → UTI, IgIV 2 g/kg em 2–5 dias ou plasmaférese.',
        'Em IOT: suspender piridostigmina temporariamente.',
        'Evitar drogas que pioram: aminoglicosídeos, fluoroquinolonas, macrolídeos, magnésio IV, betabloqueadores, bloqueadores neuromusculares.'
      ]}
    ],
    exames: ['Eletrólitos (K, Mg, P, Ca)', 'CPK', 'TSH', 'Gasometria', 'CVF / PImáx / PEmáx seriados', 'RM de coluna (se suspeita medular)', 'LCR', 'Eletroneuromiografia', 'Anticorpo anti-receptor de acetilcolina, anti-MuSK', 'TC de tórax (timoma, se miastenia)'],
    meds: [
      { n: 'Imunoglobulina humana IV', d: 'SGB: 0,4 g/kg/dia × 5 dias. Miastenia: 2 g/kg em 2–5 dias', o: 'Checar IgA, função renal; risco de trombose.' },
      { n: 'Piridostigmina', d: '30–60 mg VO 4–6×/dia', o: 'Miastenia (sintomático).' },
      { n: 'Dexametasona', d: '10 mg IV ataque + 4 mg 6/6 h', o: 'Compressão medular neoplásica.' }
    ],
    fontes: ['van Doorn PA et al. EAN/PNS Guideline on Guillain-Barré syndrome, 2023', 'Narayanaswami P et al. International Consensus Guidance for Management of Myasthenia Gravis, 2020 update', 'Neurocritical Care Society — ENLS: Acute Non-Traumatic Weakness']
  },

  {
    id: 'delirium',
    nome: 'Delirium',
    siglas: ['delirium', 'confusão aguda', 'agitação', 'estado confusional', 'CAM', 'idoso confuso'],
    cat: 'Enfermaria',
    resumo: 'Início agudo e flutuante + desatenção. É sinal de doença: procurar a causa antes de sedar.',
    fluxo: [
      { t: '1. Confirmar (CAM — aba Escalas)', tipo: 'acao', itens: [
        'Início agudo / curso flutuante + desatenção + (pensamento desorganizado OU alteração do nível de consciência).',
        'Teste rápido de atenção: meses do ano de trás para frente.'
      ]},
      { t: '2. Procurar causas', tipo: 'acao', itens: [
        'Infecção (urina, pulmão, pele, cateter).',
        'Medicamentos: anticolinérgicos, benzodiazepínicos, opioides, corticoide, anti-histamínicos.',
        'Retenção urinária, fecaloma, dor, hipóxia, hipercapnia.',
        'Na, Ca, glicemia, função renal e hepática.',
        'Abstinência (álcool, benzodiazepínico), AVC, crise não convulsiva.'
      ]},
      { t: '3. Medidas não farmacológicas (primeira linha)', tipo: 'acao', itens: [
        'Reorientação, relógio/calendário, óculos e aparelho auditivo.',
        'Higiene do sono, luz de dia / escuro à noite, mobilização precoce.',
        'Família presente; evitar contenção física e sondas desnecessárias.'
      ]},
      { t: 'Agitação com risco para o paciente ou equipe?', tipo: 'decisao', itens: [
        'SIM → haloperidol 0,5–1 mg VO/IM (idoso), repetir em 30–60 min se preciso; menor dose e menor tempo.',
        'Parkinson ou demência com corpos de Lewy → evitar haloperidol; quetiapina 12,5–25 mg.',
        'Abstinência alcoólica → benzodiazepínico (diazepam) + tiamina. Benzodiazepínico piora os outros tipos de delirium.'
      ]}
    ],
    exames: ['Hemograma, PCR', 'Eletrólitos (Na, Ca), glicemia', 'Função renal e hepática', 'Urina tipo 1 e urocultura', 'Gasometria', 'TSH, B12', 'RX de tórax', 'ECG', 'TC de crânio (se focal, queda, anticoagulado)'],
    meds: [
      { n: 'Haloperidol', d: '0,5–1 mg VO/IM (idoso); 2–5 mg em jovem', o: 'ECG (QT). Evitar em Parkinson/Lewy.' },
      { n: 'Quetiapina', d: '12,5–25 mg VO à noite ou 12/12 h', o: 'Preferida em parkinsonismo.' },
      { n: 'Tiamina', d: '100 mg/dia (Wernicke: 500 mg IV 8/8 h por 3 dias)', o: 'Etilistas e desnutridos.' }
    ],
    fontes: ['NICE CG103 — Delirium: prevention, diagnosis and management (atualização 2023)', 'Inouye SK et al. Confusion Assessment Method, Ann Intern Med 1990', 'AGS Beers Criteria 2023']
  },

  {
    id: 'tc',
    nome: 'Leitura sistemática da TC de crânio',
    siglas: ['TC', 'tomografia', 'imagem', 'neuroimagem', 'ASPECTS', 'TC de crânio'],
    cat: 'Imagem',
    resumo: 'Uma sequência fixa para não esquecer nada: "Blood Can Be Very Bad" (sangue, cisternas, cérebro, ventrículos, osso).',
    fluxo: [
      { t: 'B — Blood (sangue)', tipo: 'acao', itens: [
        'Sangue agudo é hiperdenso (branco). Procurar em: parênquima, espaço subaracnoide (sulcos, fissura de Sylvius), extradural (lente biconvexa), subdural (crescente), intraventricular.',
        'Subdural crônico fica hipodenso; subagudo pode ficar isodenso (difícil de ver).'
      ]},
      { t: 'C — Cisternas', tipo: 'acao', itens: [
        'Cisternas perimesencefálicas e supraselar: sangue (HSA) ou apagamento (edema / herniação).'
      ]},
      { t: 'B — Brain (cérebro)', tipo: 'acao', itens: [
        'Simetria, desvio da linha média, apagamento de sulcos.',
        'Sinais precoces de isquemia: perda da diferenciação substância branca/cinzenta, apagamento da ínsula, hipodensidade do núcleo lentiforme, artéria cerebral média hiperdensa.',
        'ASPECTS: começa em 10 e perde 1 ponto por região da ACM acometida (C, L, IC, I, M1–M6). ≤ 5 = infarto extenso.',
        'Massas, edema vasogênico, abscesso (precisa de contraste).'
      ]},
      { t: 'V — Ventrículos', tipo: 'acao', itens: [
        'Hidrocefalia: cornos temporais dilatados é sinal precoce.',
        'Sangue intraventricular; desvio ou compressão.'
      ]},
      { t: 'B — Bone (osso)', tipo: 'acao', itens: [
        'Fraturas (janela óssea), seios paranasais e mastoides (nível líquido no trauma sugere fratura de base).'
      ]},
      { t: 'Lembretes', tipo: 'alerta', itens: [
        'TC normal NÃO exclui AVC isquêmico nas primeiras horas nem AVC de fossa posterior.',
        'Sempre revisar com o laudo do radiologista.',
        'Use o botão "Perguntar ao Claude" para discutir uma imagem (sem nome ou dados do paciente).'
      ]}
    ],
    exames: [],
    meds: [],
    links: [
      { t: 'Radiopaedia — casos de TC de crânio', u: 'https://radiopaedia.org/search?q=ct+head&scope=cases' },
      { t: 'Radiopaedia — ASPECTS', u: 'https://radiopaedia.org/articles/alberta-stroke-programme-early-ct-score-aspects' }
    ],
    fontes: ['Radiopaedia — CT head: an approach', 'Barber PA et al. ASPECTS, Lancet 2000']
  }
];

// Roteiro do exame neurológico à beira do leito
// Cada seção: titulo, dica (como fazer), campos [{ rotulo, opcoes: [primeira = normal] }]
window.EXAME = [
  {
    id: 'mental', figuras: [], video: 'exame do estado mental e da linguagem afasia exame neurológico', titulo: 'Estado mental e linguagem',
    dica: 'Nível de consciência: chame pelo nome, depois toque, depois estímulo doloroso (pressão no leito ungueal ou no trapézio). Orientação: nome, local, data. Linguagem: fala espontânea, nomear 2 objetos (caneta, relógio), repetir uma frase, obedecer a uma ordem simples e uma complexa.',
    campos: [
      { rotulo: 'Consciência', opcoes: ['vigil', 'sonolento, desperta ao chamado', 'torporoso, desperta à dor', 'comatoso'] },
      { rotulo: 'Orientação', opcoes: ['orientado em tempo e espaço', 'desorientado no tempo', 'desorientado em tempo e espaço', 'não avaliável'] },
      { rotulo: 'Linguagem', opcoes: ['sem afasia', 'afasia de expressão (fluência reduzida, compreende)', 'afasia de compreensão (fluente, não compreende)', 'afasia global', 'não avaliável'] },
      { rotulo: 'Atenção', opcoes: ['atento', 'desatento (falha nos meses ao contrário)'] }
    ]
  },
  {
    id: 'pc', figuras: ['pupilas', 'face'], video: 'exame dos pares cranianos exame neurológico', titulo: 'Pares cranianos',
    dica: 'Pupilas: tamanho e fotorreação direta e consensual. Campos visuais por confrontação (4 quadrantes). Movimentos oculares em "H" e procurar nistagmo. Face: franzir a testa, fechar os olhos com força, mostrar os dentes — paralisia central poupa a testa; periférica (Bell) pega a hemiface toda. Palato, voz, deglutição e língua.',
    campos: [
      { rotulo: 'Pupilas', opcoes: ['pupilas isocóricas e fotorreagentes', 'anisocoria (D > E)', 'anisocoria (E > D)', 'midríase bilateral arreativa', 'miose bilateral puntiforme'] },
      { rotulo: 'Campos visuais', opcoes: ['sem déficit à confrontação', 'hemianopsia homônima à direita', 'hemianopsia homônima à esquerda', 'não avaliável'] },
      { rotulo: 'Motricidade ocular', opcoes: ['movimentos oculares preservados, sem nistagmo', 'desvio conjugado do olhar para a direita', 'desvio conjugado do olhar para a esquerda', 'paresia do III nervo', 'paresia do VI nervo', 'nistagmo'] },
      { rotulo: 'Face', opcoes: ['mímica facial simétrica', 'paralisia facial central à direita', 'paralisia facial central à esquerda', 'paralisia facial periférica à direita', 'paralisia facial periférica à esquerda'] },
      { rotulo: 'Bulbares', opcoes: ['sem disartria ou disfagia', 'disartria', 'disfagia', 'disartria e disfagia'] }
    ]
  },
  {
    id: 'motor', figuras: ['pronacao'], video: 'exame neurológico força muscular manobra de Mingazzini Barré', titulo: 'Motor',
    dica: 'Inspecionar atrofia e fasciculações. Tônus: mover passivamente as articulações (espasticidade = canivete, piora com velocidade; rigidez = cano de chumbo/roda denteada). Força por grupo muscular (0–5, ver aba Escalas). Manobras deficitárias: braços estendidos com palmas para cima e olhos fechados (pronação = déficit sutil); Mingazzini nos membros inferiores.',
    campos: [
      { rotulo: 'Força', opcoes: ['força grau V nos quatro membros', 'hemiparesia à direita', 'hemiparesia à esquerda', 'paraparesia', 'tetraparesia', 'monoparesia'] },
      { rotulo: 'Grau (se déficit)', opcoes: ['—', 'grau IV', 'grau III', 'grau II', 'grau I', 'grau 0 (plegia)'] },
      { rotulo: 'Tônus', opcoes: ['tônus normal', 'espasticidade', 'rigidez', 'hipotonia'] },
      { rotulo: 'Manobras deficitárias', opcoes: ['manobras deficitárias negativas', 'pronação/queda à direita', 'pronação/queda à esquerda'] }
    ]
  },
  {
    id: 'reflexos', figuras: ['babinski'], video: 'exame dos reflexos profundos e sinal de Babinski', titulo: 'Reflexos',
    dica: 'Bicipital (C5–6), tricipital (C7), patelar (L3–4), aquileu (S1). Compare lados. Graduação 0 a 4+ (aba Escalas). Cutâneo-plantar: estímulo da borda lateral do pé, do calcanhar para os dedos. Extensão do hálux = Babinski (lesão do neurônio motor superior).',
    campos: [
      { rotulo: 'Reflexos profundos', opcoes: ['reflexos profundos normoativos e simétricos (2+)', 'hiper-reflexia à direita', 'hiper-reflexia à esquerda', 'hiper-reflexia global', 'hiporreflexia global', 'arreflexia global'] },
      { rotulo: 'Cutâneo-plantar', opcoes: ['cutâneo-plantar em flexão bilateral', 'Babinski à direita', 'Babinski à esquerda', 'Babinski bilateral'] }
    ]
  },
  {
    id: 'sens', figuras: [], video: 'exame neurológico da sensibilidade', titulo: 'Sensibilidade',
    dica: 'Dor (ponta romba de um palito) e tato, comparando lados e de distal para proximal. Vibração com diapasão de 128 Hz no hálux. Propriocepção: mover o hálux para cima/baixo com olhos fechados. Procurar nível sensitivo no tronco (lesão medular).',
    campos: [
      { rotulo: 'Sensibilidade', opcoes: ['sensibilidade preservada', 'hipoestesia dimidiada à direita', 'hipoestesia dimidiada à esquerda', 'nível sensitivo', 'hipoestesia em bota e luva', 'não avaliável'] }
    ]
  },
  {
    id: 'coord', figuras: ['romberg'], video: 'exame de coordenação Romberg index-nariz marcha exame neurológico', titulo: 'Coordenação e marcha',
    dica: 'Índex-nariz e calcanhar-joelho (dismetria = lesão cerebelar ipsilateral). Movimentos alternados rápidos (disdiadococinesia). Romberg: pés juntos, olhos fechados — cai só com olhos fechados = sensitivo (propriocepção); instável de olhos abertos = cerebelar. Marcha: normal, em tandem, na ponta e no calcanhar.',
    campos: [
      { rotulo: 'Coordenação', opcoes: ['provas index-nariz e calcanhar-joelho sem dismetria', 'dismetria à direita', 'dismetria à esquerda', 'dismetria bilateral', 'não avaliável'] },
      { rotulo: 'Romberg', opcoes: ['Romberg negativo', 'Romberg positivo', 'não avaliado'] },
      { rotulo: 'Marcha', opcoes: ['marcha atípica', 'marcha hemiparética', 'marcha atáxica', 'marcha parkinsoniana', 'marcha escarvante', 'não avaliada (restrito ao leito)'] }
    ]
  },
  {
    id: 'mening', figuras: ['meningeos'], video: 'sinais meníngeos rigidez de nuca Kernig Brudzinski exame', titulo: 'Sinais meníngeos',
    dica: 'Rigidez de nuca: flexão passiva do pescoço. Kernig: quadril e joelho a 90°, estender o joelho → dor/resistência. Brudzinski: flexão do pescoço provoca flexão dos quadris. Sensibilidade baixa: ausência não exclui meningite.',
    campos: [
      { rotulo: 'Sinais meníngeos', opcoes: ['sem sinais de irritação meníngea', 'rigidez de nuca', 'rigidez de nuca, Kernig e Brudzinski positivos'] }
    ]
  }
];
