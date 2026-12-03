# Looker KPI Summary Card

![Version](https://img.shields.io/badge/version-1.2.3-059669) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E) ![Dependencies](https://img.shields.io/badge/dependencies-0-059669)

Card de indicadores personalizável para dashboards do Looker. Exibe uma métrica principal e até duas métricas secundárias com participação percentual, descrições e ícones configuráveis. O mesmo componente pode ser reutilizado para volumes, conversões, taxas e outros indicadores, sem alterar o código-fonte.

## Recursos

- Um indicador principal e zero, um ou dois detalhamentos.
- Seletores dinâmicos de measures, com rótulos amigáveis.
- Percentuais independentes para cada detalhamento.
- Formatação automática do LookML ou personalizada: números, percentuais, moeda BRL e valores compactos.
- Paletas predefinidas e personalizadas, ícones SVG, tipografia e estilos configuráveis.
- Ajuste responsivo dos espaçamentos, divisores, bordas, sombras e rodapé opcional.
- JavaScript, HTML, CSS e SVG, sem bibliotecas externas.

## Início rápido

Com Node.js instalado, execute:

```bash
npm run build
npm test
```

Abra `demo.html` no navegador para testar a visualização localmente. O build copia `index.js` para `dist/bundle.js`.

## Contrato de dados

A consulta deve retornar uma única linha agregada, sem pivôs, contendo as measures que serão utilizadas. Os nomes dos campos não são fixos. Por padrão, o componente utiliza a ordem dos campos selecionados no Explore.

Exemplo sintético de configuração:

| Métrica | Valor |
|---|---:|
| Total de atendimentos | 1000 |
| Atendimentos receptivos | 750 |
| Atendimentos ativos | 250 |

O card exibirá 1.000 como indicador principal e, se habilitada a participação sobre o principal, 750 (75%) e 250 (25%) como detalhamentos.

### Bases percentuais

| Modo | Comportamento |
|---|---|
| Sobre o principal | Métrica secundária dividida pelo indicador principal |
| Sobre outra medida | Métrica secundária dividida pela medida selecionada |
| Percentual existente | Utiliza uma measure percentual, em fração 0–1 ou pontos 0–100 |
| Ocultar | Não exibe participação |

Denominadores nulos ou iguais a zero não geram selo percentual. Não some taxas para construir um indicador agregado; calcule a razão sobre os volumes adequados na camada de dados.

## Exemplos de uso

| Card | Indicador principal | Detalhamentos | Participação |
|---|---|---|---|
| Atendimentos | Total | Receptivos / ativos | Sobre o principal |
| Conversões | Total de conversões | Conversões por origem | Sobre o principal |
| Taxa de conversão | Taxa geral | Taxas por origem | Oculta |

Os nomes e volumes são ilustrativos. Para testar com LookML, utilize os arquivos da pasta `examples/`, inclua a view no model de desenvolvimento e declare:

```lookml
explore: kpi_card_demo {}
```

## Personalização

| Categoria | Controles |
|---|---|
| Cabeçalho | Título, subtítulo, ícone, visibilidade e rodapé |
| Dados | Métrica principal, secundárias e quantidade de detalhes |
| Métrica 1 / 2 | Rótulos, descrições, ícones e configurações individuais |
| Cores | Paletas, destaque, fundo, textos, divisores e selos |
| Tipografia | Fonte, tamanho, peso e alinhamento |
| Formatação | Localidade, formato, casas decimais, prefixo e sufixo |
| Layout | Padding, espaçamento, borda, sombra, arredondamento e responsividade |

O formato automático utiliza a representação retornada pelo Looker. Para controlar a apresentação numérica, selecione o formato e a localidade explicitamente. As opções são salvas por tile; não há sincronização automática com coleções administrativas de cores.

## Instalação no Looker

1. Publique `dist/bundle.js` em uma URL HTTPS autorizada.
2. Acesse **Admin → Platform → Visualizations → Add Visualization**.
3. Configure os campos conforme a tabela:

| Campo | Valor |
|---|---|
| ID | Valor de `id` declarado em `looker.plugins.visualizations.add()` no bundle |
| Label | KPI Summary Card |
| Main | URL HTTPS do bundle |
| Dependencies | Vazio |

Preserve o identificador existente ao atualizar uma visualização já utilizada em dashboards. O nome de exibição administrativo pode ser configurado separadamente.

### Publicação via GitHub e jsDelivr

Em um repositório já configurado:

```bash
npm run build
npm test
git add .
git commit -m "release: KPI summary card"
git push origin main
git tag -a v1.2.3 -m "Release v1.2.3"
git push origin v1.2.3
```

URL de distribuição (substitua os placeholders):

```text
https://cdn.jsdelivr.net/gh/OWNER/REPOSITORY@v1.2.3/dist/bundle.js
```

Se a tag já existir, utilize uma versão inédita. Para rollback, restaure a URL anterior homologada. Não publique credenciais, dados internos ou código sem autorização.

## Estrutura

```text
.
├── index.js                         # Código-fonte da visualização
├── dist/bundle.js                   # Bundle publicado
├── build.cjs                        # Geração do bundle
├── test.cjs                         # Testes automatizados
├── demo.html                        # Demonstração local
├── examples/
│   ├── mock_data.sql                # Consulta de demonstração
│   └── kpi_card_demo.view.lkml      # View LookML de teste
├── package.json
└── README.md
```

## Compatibilidade e limitações

- Looker Visualization API 2.0, com opções dinâmicas via `registerOptions`.
- Uma única linha agregada; consultas com pivôs ou múltiplas linhas não são suportadas nesta versão.
- Caso as opções de estilo não apareçam no novo Explore, utilize o editor clássico enquanto disponível.
- Em tiles muito pequenos, os espaçamentos são compactados e pode haver rolagem para preservar o conteúdo.
- Fontes dependem da disponibilidade no navegador.
- A versão foi validada com dados simulados e renderização em Chromium. A homologação na instância de destino permanece necessária.
- O Metrics Grid Card é um componente separado, não incluído nesta versão.

## Referências

- [Looker Custom Visualization API](https://github.com/looker/custom_visualizations_v2)
- [jsDelivr](https://www.jsdelivr.com/)

## v1.2.1 — Compact footer metrics

No editor, selecione Layout → Modo de exibição → Métrica no rodapé. O modo Detalhamento permanece padrão para preservar cards existentes. O modo Indicador único não exibe detalhamentos.

- Selecione as measures atual e de referência no Explore (uma linha agregada, sem pivôs).
- Dados → Métrica principal: mensagens atuais.
- Formatação → Formato padrão: Compacto, uma casa decimal.
- Rodapé → Quantidade de métricas: Uma ou Duas.
- Rodapé 1 → Métrica: Principal; Referência: mensagens anteriores; Cálculo: Variação percentual.
- Texto complementar: vs. período anterior. Estado automático; direção favorável: Crescimento ou Redução.
- O cálculo relativo é atual/anterior − 1, formatado como percentual. Referência zero ou ausente resulta em —. Pontos percentuais suportam taxas em fração ou em escala 0–100.
- As métricas do rodapé têm formato, casas decimais, sinal, seta e estado independentes. Cores semânticas são personalizáveis.
- O período anterior precisa ser calculado no Explore/LookML; o componente não consulta períodos adicionais.
- O identificador legado de registro é mantido para compatibilidade. A aparência e os exemplos não dependem de uma organização específica.

## v1.2.1 — Editor contextual

- **Geral:** escolha o modelo antes de configurar as métricas. Densidade e alinhamento vertical podem ser ajustados aqui.
- **Métricas:** escolha o indicador principal, formato e tratamento de múltiplas linhas.
- **Detalhamento / Rodapé:** opções agrupadas por indicador, conforme o modelo e a quantidade selecionada.
- **Aparência:** paleta e ajustes essenciais. Ative `Exibir configurações avançadas` em Geral para acessar as demais opções.
- Os identificadores de configuração anteriores foram mantidos. O modelo padrão continua sendo Breakdown; densidade Personalizada e alinhamento Original mantêm os estilos anteriores.
- O editor usa `registerOptions` e a propriedade `hidden`; a atualização das abas depende da implementação do editor do Looker clássico e deve ser homologada na instância.

### Consultas com múltiplas linhas

O padrão continua exigindo uma única linha. Selecione `Total do Looker` e habilite Total no Explore para utilizar os totais fornecidos em `queryResponse.totals_data`. Se não forem disponibilizados, o card apresenta erro explícito, sem somar automaticamente. Primeira/última linha, soma, média simples, mínimo e máximo são opções explícitas. Não some contagens distintas, razões ou taxas sem validar a aditividade. A média simples não equivale a uma média ponderada. As agregações locais usam apenas as linhas retornadas (sujeitas ao Row Limit). Pivôs continuam não suportados.

### Atualização

Publique `dist/bundle.js` com a tag `v1.2.1`. Preserve o registro administrativo existente e altere apenas Main. O ID legado é mantido exclusivamente para compatibilidade. Para rollback, retorne à URL da versão anterior. Os testes Node verificam registro, opções condicionais, agregações e cálculos; não substituem a homologação no Looker.

## Editor stability hotfix

The editor uses four fixed sections: Geral, Dados, Aparência and Cores. Dynamic registration changes field choices and visibility, not section membership or order. Select the card model in Geral and configure the main metric and footer or breakdown in Dados. Existing configuration keys and visualization ID are retained. Looker instance validation remains required.

## v1.2.3 — Clearer editor labels

User-facing labels and dropdown captions were clarified. All internal option keys, values, defaults, sections and rendering logic remain unchanged. Complementary indicators require additional measures in the query; selecting a quantity does not create metrics.

## v1.2.3 — Tipografia e posição

A aba Tipografia reúne os tamanhos individuais. Nos novos campos, 0 significa seguir o tamanho anterior associado. Ajuste Fixo respeita os tamanhos configurados; Adaptativo reduz conforme a largura disponível; Automático permite aumentar o número principal conforme a largura. Padrão anterior preserva os presets existentes. Em Dados, escolha a posição geral e, opcionalmente, a posição individual de cada indicador ou métrica complementar: acima, abaixo, esquerda ou direita. Em largura interna de até 230px, as posições laterais são empilhadas para evitar sobreposição. O padrão continua abaixo. A nota textual permanece no rodapé.
