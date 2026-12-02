# Estado do projeto: NeuroClinic

> Arquivo de retomada. Numa conversa nova com o Claude, diga "continua o NeuroClinic" e peça para ler este arquivo primeiro. Atualizar ao fim de cada sessão de trabalho.

**Última atualização:** 02/12/2026, cache `neuroclinic-v8`

## O que é
Guia de bolso de neurologia para o rodízio de neurologia da residência, que começou em 01/12/2026. Para usar na enfermaria e no PS.

- **App:** https://sidneydachi-lgtm.github.io/NeuroClinic/
- O README tem a lista completa de recursos e as fontes.

## O que já está pronto
- Exame neurológico guiado, com resumo para copiar na evolução, ilustrações do Gemini (Babinski, pupilas, Barré, Kernig/Brudzinski, Romberg, paralisia facial, posturas, Dix-Hallpike) e links de vídeos.
- Fluxogramas: AVC isquêmico e hemorrágico, HSA, crise convulsiva e estado de mal, rebaixamento de consciência, cefaleia, meningite e encefalite, vertigem (HINTS), fraqueza aguda, delirium e leitura da TC.
- Mapa do AVC: territórios arteriais clicáveis (vistas lateral e medial) e síndromes.
- Escalas (Glasgow, NIHSS, ABCD², ICH, CAM, MEEM com sugestão de palavras e frase, Rankin, Hunt-Hess/WFNS/Fisher, MRC, reflexos) e calculadoras (trombólise, estado de mal).
- Botão "Perguntar ao Claude", que abre o app do Claude em vez de integrar por API.

## Decisões tomadas
- As imagens são geradas no Gemini a partir de um prompt que o Claude escreve. Depois o Claude confere a anatomia e integra ao app.
- Doses e condutas são conferidas em fontes confiáveis antes de entrar no app.

## Ideias em aberto
- Testar no dia a dia do rodízio e ajustar o que faltar.

## Como funciona o código
- `js/data.js`: protocolos e conteúdo clínico.
- `js/escalas.js`: escalas.
- `js/figuras.js`: ilustrações.
- `js/mapa.js`: mapa do AVC.
- `js/app.js`: telas.
- `img/`: imagens. `css/`: estilos.
- `sw.js`: offline. Aumentar `VERSAO` ao mudar arquivos.
