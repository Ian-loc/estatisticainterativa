# Estatística Interativa

Ambiente web próprio para ensinar estatística aplicada à pesquisa científica por meio de jornadas de investigação e simulações interativas.

## Direção

O Curso de Estatística para Pesquisa Científica, de Dr. Thiago F. Rangel (Universidade Federal de Goiás), é a referência pedagógica central. O projeto preserva a autoria e a procedência dos materiais originais e desenvolve implementação web própria para as simulações.

A proposta não é converter executáveis Windows nem reproduzir a interface original. É transformar objetivos conceituais em módulos web independentes, com código, textos de interface, visualizações e interações próprios.

- Curso: https://estat.bio.br/
- Autor e instituição: https://estat.bio.br/footer.html
- Primeira referência: Medindo Tendências — https://estat.bio.br/descrip.html

A página do curso declara que os vídeos são de livre uso e distribuição desde que o autor seja creditado. Essa declaração não será presumida como licença para executáveis, código-fonte, textos, imagens ou outros materiais.

## Primeira entrega

A primeira jornada implementa sete explorações: três de centralidade, três de variabilidade e uma de representação conjunta por diagrama de caixa (boxplot).

As duas primeiras usam uma amostra editável de 15 valores. A terceira usa uma distribuição de frequências discreta, com dados simulados e controles independentes por valor. A quarta reutiliza as 15 observações para calcular soma dos quadrados, variância e desvio padrão com divisor n, além de representar a faixa média ± 1 desvio padrão. A quinta compara essa faixa com Q1, mediana e Q3, usando a regra de posição especificada no Programa 5. A sexta reutiliza a distribuição de frequências da terceira atividade para comparar média, desvio padrão e quartis ponderados. A sétima associa o gráfico de frequências discretas ao boxplot, destacando quartis, mediana, bigodes e observações atípicas.

Os valores iniciais são simulados e não representam dados empíricos nem reproduzem os valores do programa original.

## Princípios

1. Aprendizagem por investigação: pergunta, previsão, exploração, observação, interpretação e transferência.
2. Autoria e procedência explícitas para cada jornada.
3. Implementação independente, sem reutilizar executáveis ou código original.
4. Transparência matemática: fórmulas, convenções, pressupostos e limites explícitos.
5. Dados simulados identificados como simulados.
6. Acessibilidade por teclado, controles convencionais e alternativas textuais.
7. Desenvolvimento incremental, com testes antes da expansão do catálogo.

## Desenvolvimento local

Requer Node.js 22.12 ou superior.

~~~bash
npm ci
npm run dev
~~~

Verificações:

~~~bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
~~~

## Documentação

- Termo de abertura: docs/PROJECT_CHARTER.md
- Modelo pedagógico: docs/PEDAGOGICAL_MODEL.md
- Autoria e procedência: docs/SOURCES_AND_ATTRIBUTION.md
- Especificação da primeira jornada: docs/journeys/01-medindo-tendencias.md

## Publicação

A aplicação é publicada automaticamente pelo GitHub Actions a partir da branch `main`.
Acesse https://ian-loc.github.io/estatisticainterativa/ . O build estático é gerado em `dist/`.
Em Settings → Pages, a origem deve ser GitHub Actions.

## Estado

Fundação e sete explorações iniciais em implementação. A aplicação ainda não está publicada. Integração à branch principal e publicação são etapas distintas e dependem de revisão e validação.
