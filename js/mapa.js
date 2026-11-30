// NeuroClinic — Mapa do AVC (territórios arteriais)
// Imagens: ilustrações geradas no Gemini pelo usuário; áreas desenhadas por cima (coordenadas 1024×1024)
window.MAPA_PATHS = {"lateral": {"ACA": "M130 320 L200 232 L300 165 L400 135 L500 122 L600 128 L700 152 L780 192 L830 240 L790 282 L730 236 L640 206 L540 196 L440 204 L345 230 L255 285 L185 350 Z", "ACP": "M830 240 L880 298 L930 400 L955 520 L935 625 L880 633 L780 620 L680 645 L580 670 L500 700 L468 712 L510 668 L600 628 L700 598 L790 572 L830 498 L845 400 L812 305 L790 282 Z", "ACM": "M185 350 L255 285 L345 230 L440 204 L540 196 L640 206 L730 236 L790 282 L812 305 L845 400 L830 498 L790 572 L700 598 L600 628 L510 668 L468 712 L400 725 L330 700 L290 650 L285 605 L230 614 L160 608 L95 565 L70 460 L95 380 L130 320 Z", "VB": "M500 702 L560 672 L650 630 L760 626 L870 640 L886 700 L845 785 L790 810 L705 815 L695 890 L640 905 L600 842 L565 790 L530 758 Z"}, "medial": {"ACA": "M150 610 L95 560 L76 500 L76 432 L105 345 L165 272 L255 205 L355 152 L480 125 L600 130 L700 158 L770 200 L755 300 L700 372 L640 412 L560 392 L470 384 L380 400 L310 440 L290 490 L320 520 L270 560 L215 598 Z", "ACP": "M770 200 L840 250 L900 330 L945 430 L955 520 L935 620 L880 625 L820 590 L740 555 L670 520 L610 505 L560 488 L500 488 L440 470 L430 428 L470 404 L560 404 L640 422 L700 382 L755 300 Z M295 628 L330 700 L400 728 L468 710 L488 640 L450 606 L380 598 Z", "VB": "M492 620 L500 560 L560 528 L620 522 L650 545 L700 565 L790 572 L850 618 L886 660 L880 730 L850 792 L780 816 L700 820 L695 890 L640 905 L600 842 L560 782 L512 742 L488 670 Z"}};

window.MAPA_AVC = [
  { k: 'ACM', n: 'Artéria cerebral média (ACM)', c: '#2563eb',
    s: [
      'Hemiparesia e hemi-hipoestesia contralaterais de predomínio braquiofacial (face e braço > perna).',
      'Desvio do olhar conjugado PARA O LADO DA LESÃO (olha para a lesão).',
      'Hemianopsia homônima contralateral (radiações ópticas).',
      'Hemisfério dominante (geralmente esquerdo): afasia. Divisão superior → afasia de expressão (Broca); divisão inferior → afasia de compreensão (Wernicke), muitas vezes sem déficit motor.',
      'Hemisfério não dominante: negligência do hemicorpo, anosognosia, apraxia de vestir.',
      'Oclusão de M1 proximal (ramos lenticuloestriados → cápsula interna): hemiplegia proporcionada (perna também) — pensar em oclusão de grande vaso e trombectomia.'
    ],
    dica: 'Braço e face piores que a perna + afasia ou negligência = ACM.' },
  { k: 'ACA', n: 'Artéria cerebral anterior (ACA)', c: '#16a34a',
    s: [
      'Hemiparesia e hipoestesia contralaterais de predomínio CRURAL (perna > braço; face poupada).',
      'Abulia, apatia, lentificação; mutismo acinético se bilateral.',
      'Incontinência urinária, reflexo de preensão (grasping), apraxia da marcha.',
      'Oclusão bilateral (ex.: ACA ázigos): paraparesia — pode imitar lesão medular.'
    ],
    dica: 'Perna pior que o braço + alteração de comportamento = ACA.' },
  { k: 'ACP', n: 'Artéria cerebral posterior (ACP)', c: '#ea580c',
    s: [
      'Hemianopsia homônima contralateral, geralmente com PRESERVAÇÃO MACULAR (lobo occipital/córtex calcarino).',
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
      'Oclusão da basilar: tetraparesia, alteração de consciência, síndrome do encarceramento (locked-in: consciente, só move os olhos na vertical). Alta mortalidade — trombectomia.',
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
window.MAPA_FONTES = ['Caplan LR. Caplan\'s Stroke: A Clinical Approach, 6ª ed.', 'Ropper AH et al. Adams and Victor\'s Principles of Neurology, 12ª ed.', 'Blumenfeld H. Neuroanatomy through Clinical Cases, 3ª ed.'];
