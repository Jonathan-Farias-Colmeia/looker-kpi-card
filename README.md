# Colmeia KPI Summary Card v1.0.0
Visualização Looker sem dependências. Um indicador principal e até dois detalhes. ID `colmeia_kpi_card` (mesmo ID do protótipo anterior; substituir somente se desejado).

## Teste e publicação
Abra `demo.html` após extrair o ZIP. `npm run build` copia index.js para dist/bundle.js; `npm test` valida sintaxe e contrato. Publique em repositório público autorizado pela empresa e crie a tag v1.0.0. Em Admin > Platform > Visualizations, registre ID colmeia_kpi_card, label Colmeia | KPI Summary Card, Main https://cdn.jsdelivr.net/gh/JonathanAsf/looker-kpi-card@v1.0.0/dist/bundle.js, sem dependencies. Se a tag existir, use uma nova versão. Configure no Explore clássico enquanto o novo editor não expuser as opções customizadas.

## Dados
Uma linha agregada, sem pivôs, com measures selecionadas. Campos dinâmicos são registrados via registerOptions. Selecione principal e até duas secundárias; automático usa a ordem dos campos. Percentual: ocultar, dividir pelo principal, dividir por outra measure, usar measure percentual em fração (0–1) ou pontos (0–100). Denominador zero ou nulo não gera selo. Formato automático usa rendered do Looker; para garantir pt-BR selecione Número ou Percentual (fração), conforme o dado. Ajuste casas decimais. Não some taxas. O arquivo examples contém dados simulados e LookML; inclua a view no model e declare explore: kpi_card_demo {}.

## Três tiles
Conversas: total_conversations, user_conversations, colmeia_conversations, participação sobre principal; conversões: total_conversions, user_conversions, colmeia_conversions, participação sobre principal; taxa: conversion_rate, user_conversion_rate, colmeia_conversion_rate, formato fração, participação desligada. Títulos, ícones e descrições por tile. Paletas locais e personalizadas persistidas pelo Looker; coleções administrativas não sincronizadas. Em altura reduzida o espaçamento é compactado; caso não caiba, permite scroll para preservar conteúdo. O Metrics Grid será componente separado.
