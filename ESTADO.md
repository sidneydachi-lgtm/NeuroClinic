# Estado do projeto: NeuroClinic

> Arquivo de retomada. Numa conversa nova com o Claude, diga "continua o NeuroClinic" e peça para ler este arquivo primeiro. Atualizar ao fim de cada sessão de trabalho.

**Última atualização:** 19/12/2026, cache `neuroclinic-v13`

## O que é
Guia de bolso de neurologia para o rodízio de neurologia da residência, que começou em 01/12/2026. Para usar na enfermaria e no PS.

- **App:** https://sidneydachi-lgtm.github.io/NeuroClinic/
- O README tem a lista completa de recursos e as fontes.

## O que já está pronto
- Exame neurológico guiado, com resumo para copiar na evolução, ilustrações do Gemini (Babinski, pupilas, Barré, Kernig/Brudzinski, Romberg, paralisia facial, posturas, Dix-Hallpike) e links de vídeos.
- Fluxogramas: AVC isquêmico e hemorrágico, HSA, crise convulsiva e estado de mal, rebaixamento de consciência, cefaleia, meningite e encefalite, vertigem (HINTS), fraqueza aguda, delirium e leitura da TC.
- Mapa do AVC com 4 abas: Territórios (lateral e medial), Vasos (Polígono de Willis + corte coronal da ACM: ACI, M1, lenticuloestriadas, M2, M3, M4, ACA, comunicantes, ACP, basilar, SCA, AICA, vertebrais, PICA, espinhal anterior, com a conduta de trombectomia por segmento), Áreas funcionais (Broca, Wernicke, motor, sensitivo, campo ocular, parietal, pré-frontal, visual, cerebelo, tronco) e Cortes (axial nos núcleos da base + mesencéfalo, ponte e bulbo com Weber, Claude/Benedikt, Parinaud, Foville/FLM, Millard-Gubler/locked-in, AICA, Wallenberg, Dejerine). Ideia inspirada no atlas The Folded Mind, com conteúdo e imagens próprios.
- Classificações interativas de AVC: Bamford/OCSP (TACS, PACS, LACS, POCS → vaso provável e link pro mapa) e TOAST (5 categorias → prevenção secundária pela AHA/ASA 2021 + ELAN), com atalhos no protocolo de AVC.
- Escalas (Glasgow, NIHSS, ABCD², ICH, CAM, MEEM com sugestão de palavras e frase, Rankin, Hunt-Hess/WFNS/Fisher, MRC, reflexos) e calculadoras (trombólise, estado de mal).
- Botão "Perguntar ao Claude", que abre o app do Claude em vez de integrar por API.

## Decisões tomadas
- As imagens são geradas no Gemini a partir de um prompt que o Claude escreve. Depois o Claude confere a anatomia e integra ao app.
- Protocolo de AVC atualizado com a conduta por segmento arterial (AHA/ASA 2026; ESCAPE-MeVO/DISTAL): trombectomia em ACI/M1 e basilar; razoável em M2 dominante; não recomendada em M2 não dominante, M3/M4, ACA, ACP.
- Doses e condutas são conferidas em fontes confiáveis antes de entrar no app.

## Ideias em aberto
- Testar no dia a dia do rodízio e ajustar o que faltar.
- Possível: imagem de Mingazzini (o Gemini repetiu a errada duas vezes).

## Como funciona o código
- `js/data.js`: protocolos e conteúdo clínico.
- `js/escalas.js`: escalas.
- `js/figuras.js`: ilustrações.
- `js/mapa.js`: mapa do AVC.
- `js/app.js`: telas.
- `img/`: imagens. `css/`: estilos.
- `sw.js`: offline. Aumentar `VERSAO` ao mudar arquivos.
