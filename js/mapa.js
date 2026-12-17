// NeuroClinic — Mapa do AVC (territórios arteriais)
// Imagens: ilustrações geradas no Gemini pelo usuário; áreas desenhadas por cima (coordenadas 1024×1024)
window.MAPA_PATHS = {"lateral": {"ACA": "M130 320 L200 232 L300 165 L400 135 L500 122 L600 128 L700 152 L780 192 L830 240 L790 282 L730 236 L640 206 L540 196 L440 204 L345 230 L255 285 L185 350 Z", "ACP": "M830 240 L880 298 L930 400 L955 520 L935 625 L880 633 L780 620 L680 645 L580 670 L500 700 L468 712 L510 668 L600 628 L700 598 L790 572 L830 498 L845 400 L812 305 L790 282 Z", "ACM": "M185 350 L255 285 L345 230 L440 204 L540 196 L640 206 L730 236 L790 282 L812 305 L845 400 L830 498 L790 572 L700 598 L600 628 L510 668 L468 712 L400 725 L330 700 L290 650 L285 605 L230 614 L160 608 L95 565 L70 460 L95 380 L130 320 Z", "VB": "M500 702 L560 672 L650 630 L760 626 L870 640 L886 700 L845 785 L790 810 L705 815 L695 890 L640 905 L600 842 L565 790 L530 758 Z"}, "medial": {"ACA": "M150 610 L95 560 L76 500 L76 432 L105 345 L165 272 L255 205 L355 152 L480 125 L600 130 L700 158 L770 200 L755 300 L700 372 L640 412 L560 392 L470 384 L380 400 L310 440 L290 490 L320 520 L270 560 L215 598 Z", "ACP": "M770 200 L840 250 L900 330 L945 430 L955 520 L935 620 L880 625 L820 590 L740 555 L670 520 L610 505 L560 488 L500 488 L440 470 L430 428 L470 404 L560 404 L640 422 L700 382 L755 300 Z M295 628 L330 700 L400 728 L468 710 L488 640 L450 606 L380 598 Z", "VB": "M492 620 L500 560 L560 528 L620 522 L650 545 L700 565 L790 572 L850 618 L886 660 L880 730 L850 792 L780 816 L700 820 L695 890 L640 905 L600 842 L560 782 L512 742 L488 670 Z"}};

window.MAPA_AVC = [
  { k: 'ACM', n: 'Artéria cerebral média (ACM)', c: '#2563eb',
    s: [
      'Hemiparesia e hemi-hipoestesia contralaterais de predomínio braquiofacial (face e braço > perna).',
      'Desvio do olhar conjugado PARA O LADO DA LESÃO (olha para a lesão).',
      'Hemianopsia homônima contralateral (radiações ópticas).',
      'Hemisfério dominante (geralmente esquerdo): afasia. M2 superior → afasia de expressão (Broca) + fraqueza de face e braço; M2 inferior → afasia de compreensão (Wernicke) e hemianopsia, muitas vezes sem déficit motor.',
      'Conduta muda com o segmento: M1 → trombectomia; M2 dominante → trombectomia razoável até 6 h; M2 não dominante, M3 e M4 → sem trombectomia (trombólise se elegível). Veja a tabela no protocolo de AVC isquêmico.',
      'Hemisfério não dominante: negligência do hemicorpo, anosognosia, apraxia de vestir.',
      'Oclusão de M1 (antes dos ramos lenticuloestriados → cápsula interna): hemiplegia proporcionada (perna também) + sinais corticais — oclusão de grande vaso, candidata a trombectomia.'
    ],
    dica: 'Braço e face piores que a perna + afasia ou negligência = ACM.' },
  { k: 'ACA', n: 'Artéria cerebral anterior (ACA)', c: '#16a34a',
    s: [
      'Hemiparesia e hipoestesia contralaterais de predomínio CRURAL (perna > braço; face poupada).',
      'Oclusão de ACA (A1/A2) é vaso médio/distal: trombectomia NÃO recomendada pela diretriz de 2026 — trombólise se elegível.',
      'Abulia, apatia, lentificação; mutismo acinético se bilateral.',
      'Incontinência urinária, reflexo de preensão (grasping), apraxia da marcha.',
      'Oclusão bilateral (ex.: ACA ázigos): paraparesia — pode imitar lesão medular.'
    ],
    dica: 'Perna pior que o braço + alteração de comportamento = ACA.' },
  { k: 'ACP', n: 'Artéria cerebral posterior (ACP)', c: '#ea580c',
    s: [
      'Hemianopsia homônima contralateral, geralmente com PRESERVAÇÃO MACULAR (lobo occipital/córtex calcarino).',
      'Oclusão de ACP (P1/P2): trombectomia NÃO recomendada pela diretriz de 2026 — trombólise se elegível (hemianopsia é déficit incapacitante).',
      'Hemisfério dominante: alexia sem agrafia (lê mal, escreve bem); anomia para cores.',
      'Bilateral: cegueira cortical, às vezes com negação da cegueira (síndrome de Anton).',
      'Tálamo (ramos talamogeniculados/talamoperfurantes): hemi-hipoestesia contralateral; dor talâmica tardia (Dejerine-Roussy).',
      'Lobo temporal medial / hipocampo: déficit de memória recente.',
      'Ramos mesencefálicos: síndrome de Weber (paralisia do III à ipsilateral + hemiparesia contralateral).'
    ],
    dica: 'Déficit de campo visual isolado (sem fraqueza) = ACP até prova em contrário.' },
  { k: 'VB', n: 'Território vertebrobasilar (tronco e cerebelo)', c: '#7c3aed',
    s: [
      'Síndromes CRUZADAS: nervo craniano ipsilateral + déficit motor/sensitivo contralateral.',
      'Sintomas: vertigem, diplopia, disartria, disfagia, ataxia, nistagmo, soluços, rebaixamento de consciência.',
      'Oclusão da basilar: tetraparesia, alteração de consciência, síndrome do encarceramento (locked-in: consciente, só move os olhos na vertical). Alta mortalidade — trombectomia recomendada até 24 h (benefício nos estudos com NIHSS ≥ 10).',
      'Topo da basilar: sonolência, alterações visuais e pupilares, déficit de memória.',
      'PICA / vertebral — Wallenberg (bulbo lateral): vertigem, ataxia, Horner e hipoestesia da FACE do mesmo lado; dor/temperatura do CORPO do lado oposto; disfagia e rouquidão. Sem fraqueza.',
      'AICA: semelhante + surdez e paralisia facial periférica ipsilaterais.',
      'Infarto cerebelar extenso: edema pode comprimir o tronco e causar hidrocefalia nas primeiras 72 h → neurocirurgia.'
    ],
    dica: 'Vertigem com qualquer sinal de tronco, ou HINTS central = vertebrobasilar.' }
];

window.SINDROMES_EXTRAS = [
  { t: 'Síndromes lacunares (pequenos vasos)', i: [
    'Motor puro: hemiparesia de face, braço e perna, sem outros sinais (perna posterior da cápsula interna ou base da ponte). A mais comum.',
    'Sensitivo puro: hemi-hipoestesia (tálamo — núcleo ventral posterolateral).',
    'Sensitivo-motor: tálamo + cápsula interna adjacente.',
    'Hemiparesia atáxica: fraqueza e ataxia no mesmo lado (ponte, cápsula interna).',
    'Disartria – mão desajeitada (ponte, joelho da cápsula interna).',
    'Não há afasia, negligência nem hemianopsia (se houver, pense em lesão cortical).'
  ]},
  { t: 'Artéria coroidea anterior', i: ['Hemiparesia + hemi-hipoestesia + hemianopsia contralaterais (cápsula interna posterior e trato óptico).'] },
  { t: 'Síndromes cruzadas clássicas do tronco', i: [
    'Weber (mesencéfalo ventral): III nervo ipsilateral (ptose, midríase, olho "para baixo e para fora") + hemiparesia contralateral.',
    'Millard-Gubler (ponte ventral): VI e/ou VII ipsilaterais + hemiparesia contralateral.',
    'Dejerine / bulbo medial: XII ipsilateral (língua desvia para o lado da lesão) + hemiparesia e perda de propriocepção contralaterais.',
    'Wallenberg (bulbo lateral): ver território vertebrobasilar.'
  ]},
  { t: 'Regra rápida para localizar', i: [
    'Afasia, negligência, desvio do olhar ou hemianopsia → córtex (circulação anterior ou ACP).',
    'Face, braço e perna igualmente fracos, sem sinais corticais → lacuna (cápsula/ponte).',
    'Déficit cruzado (face de um lado, corpo do outro) → tronco.',
    'Desvio do olhar: no AVC hemisférico olha PARA a lesão; na lesão pontina olha para o lado OPOSTO; na crise epiléptica olha para o lado oposto ao foco.'
  ]}
];
window.MAPA_FONTES = ['AHA/ASA 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke (Prabhakaran et al., Stroke 2026)', 'ESCAPE-MeVO (Goyal et al., NEJM 2025) e DISTAL (Psychogios et al., NEJM 2025)','Caplan LR. Caplan\'s Stroke: A Clinical Approach, 6ª ed.', 'Ropper AH et al. Adams and Victor\'s Principles of Neurology, 12ª ed.', 'Blumenfeld H. Neuroanatomy through Clinical Cases, 3ª ed.'];

// ---------- camadas extras: áreas funcionais e cortes ----------
window.MAPA_PATHS2 = {"fun": {"prefrontal": "M100 400 L120 300 L200 220 L300 165 L425 138 L405 290 L398 330 L330 340 L330 410 L250 440 L180 470 L110 470 Z", "motor": "M425 138 L488 128 L470 280 L455 425 L395 450 L405 290 Z", "sensitivo": "M488 128 L555 128 L535 280 L520 425 L455 425 L470 280 Z", "fef": "M330 220 L400 200 L405 290 L398 330 L330 340 L320 280 Z", "broca": "M250 440 L330 410 L390 450 L370 500 L330 520 L260 500 Z", "parietal": "M555 330 L640 300 L740 300 L800 360 L790 420 L700 415 L600 425 L540 430 Z", "wernicke": "M565 462 L700 440 L772 448 L764 500 L662 520 L575 522 Z", "visual": "M880 330 L930 420 L955 520 L935 625 L880 630 L860 520 L850 420 Z", "cerebelo": "M590 650 L700 630 L870 640 L886 700 L850 790 L760 810 L640 790 L590 740 Z", "tronco": "M500 700 L590 660 L590 740 L640 790 L700 815 L695 890 L640 905 L600 842 L560 790 L512 752 Z"}, "ax": {"caudado": "M560 320 L605 310 L615 360 L600 420 L570 455 L548 440 L555 380 Z M464 320 L419 310 L409 360 L424 420 L454 455 L476 440 L469 380 Z", "lentiforme": "M625 375 L665 370 L690 420 L692 500 L675 555 L640 560 L612 520 L602 455 Z M399 375 L359 370 L334 420 L332 500 L349 555 L384 560 L412 520 L422 455 Z", "insula": "M705 380 L745 370 L770 450 L770 560 L745 610 L710 600 L700 480 Z M319 380 L279 370 L254 450 L254 560 L279 610 L314 600 L324 480 Z", "talamo": "M530 468 L565 465 L598 492 L615 560 L605 605 L560 615 L522 600 L518 530 Z M494 468 L459 465 L426 492 L409 560 L419 605 L464 615 L502 600 L506 530 Z", "braco_ant": "M608 330 L626 378 L600 450 L578 458 L596 410 Z M416 330 L398 378 L424 450 L446 458 L428 410 Z", "joelho": "M578 458 L600 450 L604 478 L572 482 Z M446 458 L424 450 L420 478 L452 482 Z", "braco_post": "M600 450 L604 478 L616 530 L642 566 L628 592 L604 566 L592 500 Z M424 450 L420 478 L408 530 L382 566 L396 592 L420 566 L432 500 Z"}, "tr": {"parinaud": "M380 80 L500 80 L520 120 L470 140 L400 140 L360 120 Z", "weber": "M470 282 L520 265 L570 215 L600 225 L625 245 L600 320 L540 355 L490 340 L465 300 Z", "benedikt": "M450 205 L480 195 L508 215 L510 250 L480 262 L452 248 Z", "ponte_base": "M434 605 L520 605 L545 700 L500 742 L434 752 Z", "ponte_teg": "M434 512 L470 520 L520 520 L540 570 L510 602 L434 602 Z", "ponte_lat": "M545 520 L600 512 L660 560 L660 630 L600 640 L548 605 Z", "bulbo_med": "M434 905 L470 900 L480 960 L500 1020 L490 1075 L440 1080 L434 1060 Z", "bulbo_lat": "M500 880 L560 852 L592 880 L594 955 L565 982 L520 950 Z"}};

window.MAPA_FUN = [
  { k: 'motor', n: 'Córtex motor primário (giro pré-central)', c: '#16a34a', s: [
    'Comanda o movimento voluntário do lado OPOSTO do corpo.',
    'Homúnculo: face e mão na convexidade (território da ACM); perna na face medial (território da ACA).',
    'Lesão: fraqueza contralateral, com o padrão denunciando a artéria — face e braço → ACM; perna → ACA.',
    'Lesão irritativa: crise focal motora, às vezes com marcha jacksoniana (a contração "anda" pelo corpo).'
  ], dica: 'Fraqueza só da mão, sem perda sensitiva, pode ser AVC cortical pequeno — não confundir com lesão de nervo periférico.' },
  { k: 'sensitivo', n: 'Córtex sensitivo primário (giro pós-central)', c: '#ea580c', s: [
    'Recebe a sensibilidade do lado oposto do corpo, com o mesmo homúnculo do córtex motor.',
    'Lesão cortical: a sensibilidade "grosseira" (dor, temperatura) fica relativamente preservada, mas se perde a discriminação — estereognosia (reconhecer objeto na mão), grafestesia, discriminação de 2 pontos.',
    'Extinção sensitiva: sente o toque de cada lado isolado, mas não percebe o lado afetado quando os dois são tocados juntos.'
  ], dica: 'Sensibilidade primária normal mas não reconhece a moeda na mão = córtex parietal.' },
  { k: 'fef', n: 'Campo ocular frontal', c: '#7c3aed', s: [
    'Gera os movimentos sacádicos voluntários dos olhos para o lado OPOSTO.',
    'AVC (lesão destrutiva): o lado sadio "empurra" e o olhar desvia PARA O LADO DA LESÃO — o paciente olha para a lesão e para longe da hemiparesia.',
    'Crise epiléptica (lesão irritativa): o olhar desvia para o lado OPOSTO ao foco.'
  ], dica: 'Desvio do olhar + hemiparesia do outro lado = lesão hemisférica grande (pense em oclusão de grande vaso).' },
  { k: 'broca', n: 'Área de Broca (giro frontal inferior, hemisfério dominante)', c: '#0d9488', s: [
    'Produção e planejamento motor da fala.',
    'Lesão: afasia de expressão — fala não fluente, esforçada, "telegráfica"; compreensão relativamente preservada; repetição alterada; o paciente percebe o déficit e se frustra.',
    'Costuma vir com hemiparesia braquiofacial direita (divisão superior da ACM esquerda).'
  ], dica: 'Entende o que você diz, mas não consegue falar = Broca.' },
  { k: 'wernicke', n: 'Área de Wernicke (giro temporal superior posterior, dominante)', c: '#dc2626', s: [
    'Compreensão da linguagem falada e escrita.',
    'Lesão: afasia de compreensão — fala fluente porém sem sentido (parafasias, neologismos), não compreende, não repete; frequentemente sem consciência do déficit.',
    'Pode não ter fraqueza nenhuma (divisão inferior da ACM): muitas vezes é confundida com confusão mental, delirium ou quadro psiquiátrico.',
    'Pode vir com quadrantanopsia superior contralateral (radiações ópticas de Meyer, no lobo temporal).'
  ], dica: 'Idoso "confuso" de início súbito, falando muito e sem sentido = pense em Wernicke e acione o código AVC.' },
  { k: 'parietal', n: 'Lobo parietal inferior (giros supramarginal e angular)', c: '#d97706', s: [
    'Hemisfério dominante: síndrome de Gerstmann (agrafia, acalculia, agnosia digital, desorientação direita-esquerda); apraxia ideomotora.',
    'Hemisfério não dominante (geralmente direito): negligência do hemiespaço esquerdo, anosognosia (nega o déficit), apraxia de vestir, alterações visuoespaciais.',
    'Negligência grave piora muito o prognóstico de reabilitação.'
  ], dica: 'Paciente ignora o lado esquerdo e nega estar doente = parietal direito.' },
  { k: 'prefrontal', n: 'Córtex pré-frontal', c: '#2563eb', s: [
    'Funções executivas: planejamento, julgamento, controle de impulsos, iniciativa, personalidade.',
    'Lesão dorsolateral: apatia, lentificação, perseveração, dificuldade de planejamento.',
    'Lesão orbitofrontal: desinibição, impulsividade, comportamento social inadequado.',
    'Lesão medial (ACA): abulia, mutismo acinético, incontinência urinária; reflexos primitivos (preensão, sucção).'
  ], dica: 'Mudança de comportamento sem déficit motor pode ser lesão frontal — não rotule logo como psiquiátrico.' },
  { k: 'visual', n: 'Córtex visual (lobo occipital)', c: '#0891b2', s: [
    'Recebe o hemicampo visual OPOSTO de cada olho.',
    'Lesão: hemianopsia homônima contralateral, geralmente com preservação macular (território da ACP).',
    'Bilateral: cegueira cortical, com pupilas reagindo normalmente; às vezes o paciente nega a cegueira (síndrome de Anton).'
  ], dica: 'Pupilas normais com perda visual bilateral súbita = occipital bilateral (topo da basilar).' },
  { k: 'cerebelo', n: 'Cerebelo', c: '#4f46e5', s: [
    'Coordenação do MESMO lado do corpo.',
    'Hemisfério: dismetria, disdiadococinesia e tremor de intenção ipsilaterais.',
    'Vérmis: ataxia de tronco e de marcha (pode ser o único sinal — sempre teste a marcha!).',
    'Também: nistagmo, disartria escandida, vertigem.',
    'Infarto ou hematoma extenso: edema nas primeiras 72 h pode comprimir o tronco e causar hidrocefalia → neurocirurgia.'
  ], dica: 'Vertigem + não consegue ficar de pé sem apoio = cerebelo até prova em contrário.' },
  { k: 'tronco', n: 'Tronco encefálico', c: '#65a30d', s: [
    'Núcleos dos nervos cranianos III a XII, todas as vias longas motoras e sensitivas, centros do olhar e o sistema ativador da consciência.',
    'Lesão: síndromes CRUZADAS (nervo craniano de um lado, corpo do outro), alteração de consciência, diplopia, disfagia, disartria.',
    'Veja a camada "Cortes" para cada síndrome no seu nível.'
  ], dica: 'Face de um lado e corpo do outro = tronco.' }
];

window.MAPA_CORTES = [
  // axial
  { k: 'braco_post', v: 'ax', n: 'Cápsula interna — braço posterior', c: '#dc2626', s: [
    'Por aqui passam, compactadas, as fibras motoras (corticoespinhais) de face, braço e perna, e as sensitivas.',
    'Artérias: lenticuloestriadas (ACM) e coroidea anterior.',
    'Lesão: hemiparesia PROPORCIONADA contralateral (face = braço = perna), sem afasia, negligência ou hemianopsia — AVC lacunar motor puro.',
    'Lesão pequena, déficit grande.'
  ], dica: 'Hemiparesia completa e proporcionada sem sinais corticais = cápsula interna (ou base da ponte).' },
  { k: 'joelho', v: 'ax', n: 'Cápsula interna — joelho', c: '#d97706', s: [
    'Fibras corticobulbares (face, língua, faringe).',
    'Lesão: paresia facial central, disartria; pode causar a síndrome lacunar disartria–mão desajeitada.'
  ], dica: 'Disartria + mão desajeitada isoladas = lacuna (joelho da cápsula ou ponte).' },
  { k: 'braco_ant', v: 'ax', n: 'Cápsula interna — braço anterior', c: '#0891b2', s: [
    'Fibras frontopontinas e talamocorticais.',
    'Artérias: lenticuloestriadas mediais e recorrente de Heubner (ACA).',
    'Lesão: pouca fraqueza; pode dar disartria, abulia ou ser silenciosa.'
  ], dica: 'Lacuna "silenciosa" achada na TC também é marcador de doença de pequenos vasos — controlar fatores de risco.' },
  { k: 'talamo', v: 'ax', n: 'Tálamo', c: '#7c3aed', s: [
    'Estação de retransmissão sensitiva (e de vias motoras, de memória e de consciência).',
    'Artérias: talamogeniculadas e talamoperfurantes (ACP e comunicante posterior).',
    'Lacuna: AVC sensitivo puro — hemi-hipoestesia de face, braço e perna contralaterais.',
    'Semanas depois: dor talâmica (Dejerine-Roussy), dor em queimação no lado afetado.',
    'Infarto paramediano bilateral (artéria de Percheron): sonolência súbita, paralisia do olhar vertical, amnésia — TC inicial pode ser normal.',
    'Local frequente de hemorragia hipertensiva.'
  ], dica: 'Rebaixamento súbito sem déficit motor com olhar vertical alterado = pense em artéria de Percheron (peça RM).' },
  { k: 'lentiforme', v: 'ax', n: 'Putâmen e globo pálido (núcleo lentiforme)', c: '#16a34a', s: [
    'Artérias: lenticuloestriadas (ramos profundos da ACM).',
    'Putâmen = local MAIS COMUM de hemorragia hipertensiva.',
    'Hemorragia putaminal: hemiparesia e hemi-hipoestesia contralaterais, desvio do olhar para o lado da lesão; afasia ou negligência se extensa.',
    'Lacunas aqui muitas vezes são silenciosas, ou dão motor puro se pegam a cápsula vizinha.'
  ], dica: 'Hipertenso com déficit súbito + cefaleia + vômitos = suspeite de hemorragia putaminal.' },
  { k: 'caudado', v: 'ax', n: 'Núcleo caudado (cabeça)', c: '#2563eb', s: [
    'Artérias: lenticuloestriadas mediais e recorrente de Heubner.',
    'Lesão: abulia, apatia, confusão, às vezes movimentos involuntários.',
    'Hemorragia do caudado rompe facilmente no ventrículo: cefaleia, vômitos, rigidez de nuca — pode imitar HSA.'
  ], dica: 'Sangue no ventrículo + hematoma do caudado = não é aneurisma necessariamente.' },
  { k: 'insula', v: 'ax', n: 'Ínsula', c: '#ea580c', s: [
    'Território da ACM (ramos M2).',
    'Na TC precoce: o apagamento da "fita insular" é um dos primeiros sinais de isquemia da ACM.',
    'Lesão: disartria, alteração de paladar, instabilidade autonômica e arritmias (lesão insular direita).'
  ], dica: 'Procure o sinal da fita insular em toda TC de AVC agudo (entra no ASPECTS).' },
  // tronco
  { k: 'parinaud', v: 'tr', n: 'Mesencéfalo dorsal (teto) — Parinaud', c: '#2563eb', s: [
    'Paralisia do olhar vertical para cima, retração palpebral, nistagmo de convergência-retração.',
    'Pupilas que reagem melhor à acomodação do que à luz.',
    'Causas: tumor de pineal, hidrocefalia, AVC talâmico ou mesencefálico dorsal.'
  ], dica: 'Não olha para cima + hidrocefalia = Parinaud.' },
  { k: 'benedikt', v: 'tr', n: 'Tegmento mesencefálico (núcleo rubro) — Claude / Benedikt', c: '#ea580c', s: [
    'III nervo ipsilateral (ptose, midríase, olho para baixo e para fora).',
    'Contralateral: ataxia e tremor (Claude) ± hemiparesia e movimentos involuntários (Benedikt).',
    'Artéria: ramos paramedianos da ACP / topo da basilar.'
  ], dica: 'III nervo + tremor/ataxia do outro lado = núcleo rubro.' },
  { k: 'weber', v: 'tr', n: 'Base do mesencéfalo (pedúnculo) — Weber', c: '#16a34a', s: [
    'III nervo ipsilateral + hemiparesia contralateral (face, braço e perna).',
    'Artéria: ramos paramedianos da ACP / topo da basilar.',
    'Diferencial importante: herniação uncal comprimindo III e pedúnculo.'
  ], dica: 'Olho "para baixo e para fora" de um lado + hemiparesia do outro = Weber.' },
  { k: 'ponte_teg', v: 'tr', n: 'Tegmento pontino — Foville / FLM', c: '#0d9488', s: [
    'Núcleo do VI, centro do olhar horizontal (FRPP), VII e fascículo longitudinal medial (FLM).',
    'Foville: paralisia do olhar conjugado PARA o lado da lesão + paralisia facial periférica ipsilateral + hemiparesia contralateral.',
    'FLM: oftalmoplegia internuclear — o olho do lado da lesão não aduz e o outro tem nistagmo ao abduzir; convergência preservada. Jovem: pense em esclerose múltipla; idoso: AVC.',
    'Lesão do FLM + FRPP do mesmo lado: síndrome do "um e meio".'
  ], dica: 'Na ponte o olhar desvia para o lado OPOSTO da lesão (no hemisfério, para o mesmo lado).' },
  { k: 'ponte_base', v: 'tr', n: 'Base da ponte paramediana — lacunas / Millard-Gubler', c: '#7c3aed', s: [
    'Feixes corticoespinhais e fibras pontocerebelares; artérias: ramos paramedianos da basilar.',
    'Lacunas: motor puro, hemiparesia atáxica, disartria–mão desajeitada.',
    'Com os fascículos do VI e/ou VII: Millard-Gubler (VI/VII ipsilateral + hemiparesia contralateral).',
    'Lesão bilateral (oclusão da basilar): síndrome do encarceramento — tetraplegia e anartria, consciência preservada, só move os olhos na vertical e pisca.'
  ], dica: 'Paciente "em coma" que pisca ou olha para cima sob comando = locked-in. Sempre peça para olhar para cima!' },
  { k: 'ponte_lat', v: 'tr', n: 'Ponte lateral / pedúnculo cerebelar médio — AICA', c: '#d97706', s: [
    'Vertigem, náuseas, nistagmo, ataxia ipsilateral.',
    'Surdez súbita e paralisia facial periférica ipsilaterais (diferente do Wallenberg).',
    'Horner ipsilateral; hipoestesia da face ipsilateral e dor/temperatura do corpo contralateral.'
  ], dica: 'Vertigem aguda + surdez súbita nova = AICA (HINTS+) — não é labirintite até prova em contrário.' },
  { k: 'bulbo_lat', v: 'tr', n: 'Bulbo lateral — Wallenberg', c: '#0891b2', s: [
    'Artérias: vertebral ou PICA (pense em dissecção da vertebral no jovem com cervicalgia).',
    'Ipsilateral: ataxia, síndrome de Horner, perda de dor e temperatura na FACE.',
    'Contralateral: perda de dor e temperatura no CORPO.',
    'Vertigem, nistagmo, náuseas; disfagia, rouquidão e soluços (núcleo ambíguo — IX e X).',
    'SEM fraqueza: não exclua AVC só porque a força está normal.'
  ], dica: 'Disfagia importante: mantenha em jejum até avaliar deglutição (risco de aspiração).' },
  { k: 'bulbo_med', v: 'tr', n: 'Bulbo medial — Dejerine', c: '#dc2626', s: [
    'Artérias: ramos paramedianos da vertebral / espinhal anterior.',
    'Ipsilateral: XII — a língua desvia PARA o lado da lesão.',
    'Contralateral: hemiparesia poupando a face (pirâmide) e perda de propriocepção e vibração (lemnisco medial).'
  ], dica: 'Língua desvia para um lado e o corpo fraco é o outro = bulbo medial.' }
];

// ---------- camada Vasos (segmentos arteriais) ----------
window.MAPA_PATHS3 = {"acm": {"lenticulo": "M330 640 L505 640 L512 790 L330 805 Z", "aci": "M255 850 L300 835 L332 862 L378 1082 L330 1088 L262 922 Z", "aca": "M232 758 L272 752 L302 818 L286 836 L250 802 Z", "m1": "M296 812 L420 792 L560 768 L578 802 L432 832 L312 852 Z", "m2": "M538 556 L600 536 L642 618 L604 782 L562 802 L534 702 Z", "m3": "M600 420 L682 398 L704 480 L654 560 L646 640 L604 622 L602 540 Z", "m4": "M640 236 L702 266 L762 400 L805 560 L805 770 L762 805 L702 795 L705 700 L744 600 L724 480 L692 400 L662 318 Z"}, "willis": {"acom": "M395 268 L470 268 L470 306 L395 306 Z", "aca": "M383 88 L421 88 L421 268 L385 282 Z M481 88 L443 88 L443 268 L479 282 Z M300 372 L345 322 L398 282 L410 310 L362 346 L338 386 Z M564 372 L519 322 L466 282 L454 310 L502 346 L526 386 Z", "aci": "M328 362 L372 362 L372 408 L328 408 Z M536 362 L492 362 L492 408 L536 408 Z", "m1": "M60 352 L298 362 L326 378 L326 432 L288 432 L60 398 Z M804 352 L566 362 L538 378 L538 432 L576 432 L804 398 Z", "pcom": "M308 424 L342 418 L366 516 L336 530 Z M556 424 L522 418 L498 516 L528 530 Z", "acp": "M200 558 L350 512 L420 538 L430 572 L356 562 L205 606 Z M664 558 L514 512 L444 538 L434 572 L508 562 L659 606 Z", "sca": "M262 612 L330 576 L404 572 L404 602 L332 608 L272 638 Z M602 612 L534 576 L460 572 L460 602 L532 608 L592 638 Z", "basilar": "M400 572 L462 572 L464 812 L398 812 Z", "aica": "M280 792 L398 745 L402 778 L320 824 Z M584 792 L466 745 L462 778 L544 824 Z", "vert": "M398 816 L432 836 L352 1066 L300 1066 Z M466 816 L432 836 L512 1066 L564 1066 Z", "pica": "M238 1000 L320 950 L342 978 L262 1034 Z M626 1000 L544 950 L522 978 L602 1034 Z", "esp": "M412 872 L452 872 L452 1030 L412 1030 Z"}};

window.MAPA_VASOS = [
  { k: 'aci', v: 'acm', n: 'Carótida interna (ACI) intracraniana', c: '#16a34a', s: [
    'Termina dividindo-se em cerebral média (ACM) e cerebral anterior (ACA) — oclusão do "T carotídeo" pega os dois territórios.',
    'Clínica: hemiplegia, afasia (dominante) ou negligência, desvio do olhar, hemianopsia; muitas vezes rebaixamento de consciência.',
    'Grande vaso → trombectomia RECOMENDADA (0–6 h: NIHSS ≥ 6, Rankin prévio 0–1, ASPECTS ≥ 3; 6–24 h com seleção por imagem). Trombólise antes, se elegível, sem atrasar a transferência.',
    'Lembre da oclusão em tandem (cervical + intracraniana) e da dissecção carotídea no jovem (dor cervical + Horner).'
  ], dica: 'Desvio do olhar + hemiplegia + afasia ou negligência = pense em ACI/M1 e peça angioTC na mesma ida à tomografia.' },
  { k: 'm1', v: 'acm', n: 'M1 — segmento horizontal da ACM', c: '#7c3aed', s: [
    'Da origem da ACM até a bifurcação, correndo horizontalmente na base do cérebro.',
    'Dá as artérias lenticuloestriadas (núcleos da base e cápsula interna): por isso a oclusão de M1 proximal soma déficit profundo + cortical.',
    'Clínica: hemiplegia de face, braço e perna (proporcionada), hemi-hipoestesia, hemianopsia, desvio do olhar para o lado da lesão, afasia global (dominante) ou negligência (não dominante).',
    'TC sem contraste: pode mostrar o sinal da ACM hiperdensa (trombo).',
    'Grande vaso → trombectomia RECOMENDADA, inclusive em núcleo grande: ASPECTS 3–5 até 24 h se < 80 anos e sem efeito de massa; ASPECTS 0–2 até 6 h é razoável em casos selecionados.'
  ], dica: 'Na angioTC, M1 é o "tronco" horizontal antes de a ACM se dividir. Ocluído aqui = trombectomia.' },
  { k: 'lenticulo', v: 'acm', n: 'Artérias lenticuloestriadas (perfurantes)', c: '#2563eb', s: [
    'Ramos finos que saem de M1 e sobem para putâmen, globo pálido, caudado e cápsula interna.',
    'Oclusão isolada (doença de pequenos vasos — HAS, DM): AVC lacunar, como o motor puro da cápsula interna.',
    'Ruptura: local mais comum de hemorragia hipertensiva (putâmen).',
    'Não são alvo de trombectomia. Lacuna com déficit incapacitante pode receber trombólise na janela.'
  ], dica: 'Infarto profundo pequeno + hemiparesia proporcionada sem sinais corticais = perfurante, não grande vaso.' },
  { k: 'm2', v: 'acm', n: 'M2 — divisões sobre a ínsula', c: '#0d9488', s: [
    'Após a bifurcação, a ACM corre sobre a ínsula em duas (às vezes três) divisões.',
    'Divisão superior: fraqueza de face e braço, afasia de expressão (Broca) no dominante.',
    'Divisão inferior: afasia de compreensão (Wernicke) ou confusão, hemianopsia/quadrantanopsia, muitas vezes SEM fraqueza.',
    'M2 dominante (a divisão que irriga a maior parte do território): trombectomia razoável até 6 h se Rankin 0–1, NIHSS ≥ 6 e ASPECTS ≥ 6 (benefício incerto).',
    'M2 não dominante ou codominante: trombectomia NÃO recomendada — trombólise se elegível.'
  ], dica: 'M2 é a zona de decisão: discuta o caso com a neurorradiologia intervencionista.' },
  { k: 'm3', v: 'acm', n: 'M3 — segmento opercular', c: '#d97706', s: [
    'Ramos que contornam o opérculo para sair da fissura de Sylvius.',
    'Oclusão: síndromes corticais mais restritas — afasia isolada, fraqueza só da mão, negligência.',
    'Vaso médio/distal: trombectomia NÃO recomendada (ESCAPE-MeVO, DISTAL). Trombólise se o déficit for incapacitante (afasia isolada conta!).'
  ], dica: 'Déficit cortical pequeno e isolado + oclusão distal = trombólise, não trombectomia.' },
  { k: 'm4', v: 'acm', n: 'M4 — ramos corticais', c: '#0891b2', s: [
    'Ramos terminais na superfície do córtex.',
    'Oclusão: infartos corticais pequenos; múltiplos e em territórios diferentes sugerem fonte embólica (FA, endocardite, forame oval).',
    'Sem trombectomia. Trombólise se déficit incapacitante. Investigar a fonte embólica.'
  ], dica: 'Vários infartos corticais pequenos em territórios diferentes = procure a fonte cardíaca.' },
  { k: 'aca', v: 'acm', n: 'ACA — cerebral anterior (A1/A2)', c: '#ea580c', s: [
    'A1: da carótida até a comunicante anterior; A2: depois dela, subindo pela face medial do hemisfério.',
    'Oclusão de A1 costuma ser compensada pela comunicante anterior; A2 dá a síndrome clássica: perna > braço, abulia, incontinência.',
    'Vaso médio/distal: trombectomia NÃO recomendada pela diretriz de 2026 — trombólise se elegível.'
  ], dica: 'Perna fraca e face poupada = ACA (A2).' }
];

window.MAPA_VASOS.push(
  { k: 'acom', n: 'Comunicante anterior', c: '#2563eb', s: [
    'Une as duas cerebrais anteriores.',
    'Local MAIS comum de aneurisma cerebral → HSA.',
    'Permite circulação colateral: por isso uma oclusão de A1 pode passar sem sintomas.'
  ], dica: 'Cefaleia em trovoada: o aneurisma mais provável está aqui.' },
  { k: 'pcom', n: 'Comunicante posterior', c: '#0891b2', s: [
    'Liga a carótida interna ao sistema posterior (cerebral posterior).',
    'Aneurisma da comunicante posterior comprime o III nervo: ptose + midríase + olho para baixo e para fora, com cefaleia. É EMERGÊNCIA (risco de ruptura): peça angioTC.',
    'Variante "ACP fetal": a cerebral posterior nasce da carótida — uma oclusão carotídea pode então infartar também o lobo occipital.'
  ], dica: 'III nervo com pupila dilatada = compressão (aneurisma) até prova em contrário; com pupila poupada, pense em causa microvascular (diabetes).' },
  { k: 'acp', n: 'ACP — cerebral posterior (P1/P2)', c: '#ea580c', s: [
    'P1: do topo da basilar até a comunicante posterior; dá as talamoperfurantes (inclusive a artéria de Percheron) e ramos para o mesencéfalo.',
    'P2: depois da comunicante, contornando o mesencéfalo até o lobo occipital e o temporal medial.',
    'Clínica: hemianopsia homônima com preservação macular, alexia sem agrafia, déficit de memória, síndromes talâmicas; P1 pode dar Weber.',
    'Vaso médio/distal: trombectomia NÃO recomendada pela diretriz de 2026 — trombólise se elegível (hemianopsia é incapacitante).'
  ], dica: 'Hemianopsia súbita isolada também é AVC: aciona o código.' },
  { k: 'basilar', n: 'Artéria basilar', c: '#dc2626', s: [
    'Formada pela união das duas vertebrais; dá os ramos pontinos, a AICA e a cerebelar superior, e termina se dividindo nas cerebrais posteriores.',
    'Oclusão: vertigem, diplopia, disartria, tetraparesia, rebaixamento; pode começar com sintomas flutuantes ou "em escada".',
    'Topo da basilar: sonolência, alterações visuais e pupilares, amnésia.',
    'Bilateral na ponte: síndrome do encarceramento (locked-in).',
    'Trombectomia RECOMENDADA até 24 h (diretriz de 2026; benefício demonstrado com NIHSS ≥ 10).'
  ], dica: 'Rebaixamento súbito sem causa clara + sinais de tronco = angioTC já, pensando na basilar.' },
  { k: 'sca', n: 'Cerebelar superior (SCA)', c: '#0d9488', s: [
    'Último ramo da basilar antes das cerebrais posteriores; irriga a face superior do cerebelo e parte do mesencéfalo dorsolateral.',
    'Oclusão: ataxia de membros ipsilateral, disartria, marcha atáxica; vertigem é menos proeminente que na PICA.',
    'Frequentemente acompanha a oclusão do topo da basilar.'
  ], dica: 'Ataxia do braço de um lado + disartria = pense em SCA.' },
  { k: 'aica', n: 'Cerebelar anteroinferior (AICA)', c: '#7c3aed', s: [
    'Ramo da basilar para a ponte lateral, o pedúnculo cerebelar médio e o ouvido interno (artéria labiríntica).',
    'Oclusão: vertigem, surdez súbita e paralisia facial periférica ipsilaterais, ataxia, Horner.',
    'Infarto cerebelar extenso pode inchar nas primeiras 72 h → vigiar hidrocefalia.'
  ], dica: 'Vertigem + surdez súbita = AICA até prova em contrário (HINTS+).' },
  { k: 'vert', n: 'Artérias vertebrais', c: '#65a30d', s: [
    'Sobem pelo pescoço e se unem para formar a basilar; dão a PICA e a espinhal anterior.',
    'Dissecção: cervicalgia ou dor occipital + sintomas posteriores (ex.: Wallenberg), muitas vezes no jovem após trauma ou manipulação cervical.',
    'Oclusão de vertebral dominante ou das duas se comporta como a da basilar — discutir com a neurorradiologia intervencionista.'
  ], dica: 'Jovem com dor na nuca + vertigem ou ataxia = pense em dissecção vertebral.' },
  { k: 'pica', n: 'Cerebelar posteroinferior (PICA)', c: '#92400e', s: [
    'Ramo da vertebral para o bulbo lateral e a face inferior do cerebelo.',
    'Oclusão: síndrome de Wallenberg (ver aba Cortes) e/ou infarto cerebelar inferior.',
    'Infarto cerebelar isolado pode se apresentar só como vertigem — parece neurite vestibular: use o HINTS.'
  ], dica: 'Vertigem que impede o paciente de sentar ou andar = cerebelo até prova em contrário.' },
  { k: 'esp', n: 'Espinhal anterior', c: '#0f766e', s: [
    'Nasce das vertebrais e desce pela face anterior do bulbo e da medula.',
    'No bulbo: síndrome bulbar medial (Dejerine).',
    'Na medula: paraparesia ou tetraparesia súbita, perda de dor e temperatura abaixo do nível, retenção urinária, com propriocepção e vibração PRESERVADAS (cordões posteriores poupados).',
    'Causas: cirurgia de aorta, dissecção, hipotensão grave.'
  ], dica: 'Paraplegia súbita com vibração preservada = infarto medular anterior.' }
);
