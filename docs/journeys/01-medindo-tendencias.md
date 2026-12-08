# Jornada 01 — Medindo Tendências

**Referência:** Thiago F. Rangel, Curso de Estatística para Pesquisa Científica, aula Medindo Tendências.  
**Fonte:** https://estat.bio.br/descrip.html  
**Consulta da fonte:** 07/12/2026  
**Estado:** sete explorações implementadas; validação pedagógica humana pendente.

## Escopo da jornada

A aula original organiza a investigação em medidas de centralidade, medidas de variabilidade e representação gráfica. Esta entrega cobre as três explorações de centralidade, três de variabilidade e uma de representação conjunta por diagrama de caixa.

## Etapa 1 — Buscando o valor da média

### Pergunta

Qual valor de referência equilibra a soma dos desvios de um conjunto de observações?

### Objetivo

Compreender a média aritmética como o valor de referência para o qual a soma dos desvios assinados das observações é zero.

### Previsão orientadora

O que acontece com a soma dos desvios quando o valor de referência aumenta ou diminui?

### Exploração

O estudante altera 15 observações e move o valor de referência. A interface mostra a posição dos dados, a média e a soma dos desvios em relação à referência. A interação usa controles numéricos e deslizantes acessíveis, em vez de depender exclusivamente de arrastar elementos. Após a exploração, um botão permite conferir o equilíbrio usando a média exata, inclusive quando esta não coincide com um passo fixo do controle. Os números exibidos são arredondados.

### Definição

Para observações x₁, ..., xₙ, a média é:

x̄ = (x₁ + ... + xₙ) / n

Para um valor de referência c, a soma dos desvios assinados é:

D(c) = Σ(xᵢ − c) = n(x̄ − c)

Logo, D(c) = 0 quando c = x̄.

## Etapa 2 — A média e a mediana

### Pergunta

Uma observação muito distante das demais altera a média e a mediana da mesma forma?

### Objetivo

Comparar duas medidas de centralidade e investigar a sensibilidade da média a valores extremos.

### Previsão orientadora

Qual medida deve se deslocar mais se o maior valor ficar muito distante dos demais?

### Exploração

A mesma amostra de 15 observações pode ser editada individualmente. A interface calcula novamente a média e a mediana e apresenta ambas no mesmo eixo. O estudante altera uma observação para um valor distante das demais e compara o deslocamento das duas medidas.

### Definição

A mediana é determinada depois de ordenar as observações:

- Para n ímpar, é a observação na posição (n + 1) / 2.
- Para n par, é a média das observações nas posições n / 2 e n / 2 + 1.

A média utiliza a magnitude de todas as observações. A mediana depende da posição central na amostra ordenada. Por isso, uma observação extrema pode deslocar a média mais intensamente do que a mediana, embora o efeito dependa da posição e da configuração dos dados.

## Etapa 3 — A média e a mediana de uma distribuição

### Pergunta

Como o formato de uma distribuição de frequências altera a posição da média e da mediana?

### Objetivo

Investigar como distribuições simétricas e assimétricas afetam as medidas de centralidade.

### Previsão orientadora

Se as frequências aumentarem nos valores altos, qual medida tende a se deslocar mais?

### Exploração

O estudante modifica as frequências de nove valores discretos didáticos. A aplicação recalcula a média ponderada e a mediana com base nas frequências. Há configurações iniciais simétrica, com cauda à direita e com cauda à esquerda; as frequências também podem ser editadas individualmente.

### Cálculos

A média ponderada é:

x̄ = Σ(xᵢ fᵢ) / Σfᵢ

A mediana é determinada pela posição central da amostra expandida de acordo com as frequências acumuladas. Para n par, calcula-se a média dos dois valores centrais.

### Limite da adaptação

A aula original utiliza um histograma de uma distribuição fictícia de estaturas e permite modificar as frequências das classes. Esta implementação usa nove valores discretos simulados para tornar os cálculos transparentes. Portanto, a experiência preserva o objetivo conceitual, mas não reproduz o tipo de variável, os dados ou o programa original.

## Etapa 4 — O desvio padrão

### Pergunta

Como resumir a dispersão das observações em torno da média sem que desvios positivos e negativos se anulem?

### Objetivo

Compreender o desvio padrão como a raiz quadrada da média dos quadrados dos desvios em relação à média aritmética e observar sua sensibilidade a valores extremos.

### Previsão orientadora

Por que um desvio muito grande pesa mais na soma dos quadrados?

### Exploração

O estudante reutiliza as 15 observações editáveis das etapas anteriores. A média é recalculada a cada alteração; as observações acima e abaixo da média são distinguidas no gráfico. A aplicação calcula a soma dos quadrados dos desvios, a variância, o desvio padrão e representa a faixa descritiva entre média menos um desvio padrão e média mais um desvio padrão.

### Cálculos e convenção

A soma dos quadrados dos desvios é:

SQ = Σ(xᵢ − x̄)²

A variância nesta experiência é:

σ² = SQ / n

O desvio padrão é:

σ = √σ²

A descrição do Programa 4 determina dividir a soma dos quadrados pelo número de observações. A implementação, portanto, usa divisor n. Não aplica a correção n − 1, que corresponde a outra convenção de estimação da variância populacional a partir de uma amostra.

### Interpretação e limites

O desvio padrão retorna à unidade original da variável, enquanto a variância fica na unidade ao quadrado. Como as diferenças são elevadas ao quadrado, observações extremas têm influência ampliada sobre a medida. A faixa média ± 1 desvio padrão é uma representação descritiva; não é intervalo de confiança e não garante uma proporção fixa de observações para qualquer distribuição.

## Etapa 5 — O desvio padrão e os quartis

### Pergunta

Qual medida é mais sensível a uma observação extrema: o desvio padrão ou os quartis?

### Objetivo

Comparar uma medida de dispersão baseada nos desvios quadráticos com medidas de posição determinadas pela ordenação das observações.

### Previsão orientadora

Qual medida tende a mudar menos quando apenas o valor mais extremo aumenta?

### Exploração

O estudante continua a editar as mesmas 15 observações. A aplicação apresenta a faixa média ± 1 desvio padrão, os quartis inferior e superior e a mediana em uma escala comum. A alteração de uma observação extrema permite observar se o desvio padrão se desloca mais do que os quartis.

### Convenção de cálculo

Para n = 15, a regra descrita no Programa 5 define:

- Q1: quarta menor observação da amostra ordenada.
- Q3: quarta maior observação da amostra ordenada.
- Mediana: observação central, na oitava posição.

O intervalo interquartil é:

IQR = Q3 − Q1

A implementação usa essa regra de posição, sem interpolação entre valores.

### Interpretação e limites

O desvio padrão utiliza a magnitude de todos os desvios em relação à média e eleva essas diferenças ao quadrado. Os quartis dependem das posições dos valores ordenados e podem permanecer estáveis quando uma observação extrema muda sem alterar as posições que definem Q1 e Q3. Diferentes métodos de cálculo de quartis podem produzir resultados distintos; por isso, a convenção adotada é explicitada.

## Etapa 6 — O desvio padrão e os quartis de uma distribuição

### Pergunta

Como a forma de uma distribuição de frequências altera o desvio padrão e os quartis?

### Objetivo

Investigar como a concentração e a assimetria das frequências afetam medidas de dispersão e posição.

### Previsão orientadora

O que você espera que aconteça com a média e o desvio padrão quando uma cauda se alonga?

### Exploração

A aplicação reutiliza as frequências editáveis da Etapa 3. O estudante pode alternar entre distribuições simétricas e assimétricas ou editar cada frequência. A interface calcula média ponderada, variância com divisor n, desvio padrão, mediana, Q1, Q3 e intervalo interquartil, além de representar as medidas junto ao gráfico de frequências.

### Cálculos

Para valores xᵢ e frequências fᵢ:

x̄ = Σ(fᵢxᵢ) / n

σ² = Σ[fᵢ(xᵢ − x̄)²] / n

σ = √σ²

Os quartis são localizados nas posições ⌈n/4⌉ e ⌈3n/4⌉ (arredondamento para cima, índices iniciados em 1), usando frequências acumuladas. Em dados discretos com empates, o intervalo fechado Q1–Q3 pode conter mais de 50% das observações. A implementação exige pelo menos quatro observações para calcular quartis.

### Limite da adaptação e decisão metodológica

O Programa 6 original usa um histograma de estaturas fictícias. Esta implementação reutiliza a distribuição discreta simulada de nove valores da Etapa 3. A descrição pública do Programa 6 não especifica o algoritmo dos quartis; por isso, a implementação estende a regra de posição do Programa 5 por meio das frequências acumuladas. Essa escolha é uma decisão de implementação, não uma especificação explícita da fonte.

## Etapa 7 — Diagrama de caixa (boxplot)

### Pergunta

Como um diagrama de caixa resume a distribuição e destaca observações atípicas?

### Objetivo

Interpretar mediana, quartis, limites dos bigodes e valores atípicos em uma representação unidimensional, relacionada ao gráfico de frequências.

### Previsão orientadora

Em que situação você espera que um ponto seja desenhado além de um dos bigodes?

### Exploração

A aplicação reutiliza a distribuição de frequências editável das Etapas 3 e 6. O boxplot é atualizado quando as frequências mudam. A caixa representa Q1 a Q3, a linha interna representa a mediana, os bigodes alcançam os valores observados mais extremos dentro dos limites e os pontos fora dos limites são destacados.

### Regra de limites adotada

A descrição pública do Programa 7 não especifica a fórmula dos limites dos bigodes nem o critério de identificação de valores atípicos. Esta implementação adota a regra de Tukey:

Limite inferior = Q1 − 1,5 × IQR

Limite superior = Q3 + 1,5 × IQR

Os bigodes terminam no menor e no maior valores observados que permanecem dentro desses limites. Valores além dos limites são apresentados como atípicos. Esta é uma decisão de implementação explícita, não uma regra atribuída à fonte original.

Os quartis são calculados pela regra de posição acumulada da Etapa 6, também identificada como escolha de implementação.

## Transferência para decisões de pesquisa

Os dados da jornada são simulados. Em um conjunto de dados científico, a escolha e a interpretação das medidas devem considerar variável, unidade, tamanho da amostra, escala, desenho amostral, contexto de coleta e pergunta de pesquisa.

A análise deve examinar a distribuição e considerar medidas complementares quando assimetria ou valores extremos puderem alterar a descrição. O boxplot sinaliza observações que merecem investigação, mas não identifica automaticamente erros nem justifica exclusão. Qualquer correção ou exclusão deve ser sustentada por verificação do registro original, do método de medição e do contexto ecológico, preservando a proveniência.

As previsões orientadoras, os objetivos por atividade e esta síntese de transferência são redação pedagógica própria da implementação; não são transcrições da aula de referência.

## Controles e continuidade entre atividades

As etapas 1, 2, 4 e 5 compartilham as 15 observações. As etapas 3, 6 e 7 compartilham as frequências discretas. Os controles locais expansíveis permitem editar e restaurar os dados junto de cada visualização, sem retornar à etapa anterior. Restaurar o experimento inicial na etapa 1 também restabelece a referência em 12; a restauração local das observações não altera a referência. Os presets de frequência estão disponíveis nas etapas 3, 6 e 7. Nenhum cálculo ou convenção estatística é alterado por esta organização.

## Critérios de aceitação

- Alterar uma frequência atualiza média ponderada, mediana e total de observações.
- A média ponderada é calculada pela soma dos produtos valor × frequência dividida pela frequência total.
- A mediana ponderada é correta para totais pares e ímpares.
- Frequências devem ser inteiros não negativos; uma distribuição sem observações não produz medidas.
- Os exemplos simétrico e assimétricos apresentam relações esperadas entre média e mediana.
- Os dados são identificados como simulados.
- A soma dos quadrados dos desvios, a variância e o desvio padrão são recalculados quando uma observação muda.
- A variância e o desvio padrão usam divisor n, conforme o Programa 4.
- O gráfico distingue observações acima e abaixo da média e representa a faixa média ± 1 desvio padrão.
- A faixa é identificada como descritiva, sem ser confundida com intervalo de confiança.
- Para n = 15, Q1 corresponde à quarta menor observação e Q3 à quarta maior, sem interpolação.
- O intervalo interquartil é calculado como Q3 − Q1.
- A visualização distingue a faixa média ± 1 desvio padrão, o intervalo Q1–Q3 e a mediana.
- A Etapa 6 recalcula média, variância, desvio padrão e quartis ao alterar as frequências da Etapa 3.
- A Etapa 7 atualiza caixa, mediana, bigodes e valores atípicos ao alterar as frequências.
- Os limites do boxplot usam Q1 − 1,5 × IQR e Q3 + 1,5 × IQR, conforme decisão de implementação explicitada.
- Os bigodes alcançam os valores observados mais extremos dentro dos limites; valores externos são contados e apresentados como atípicos.
- Os cálculos ponderados usam o total de frequências como n e o divisor n na variância.
- Os quartis da distribuição são localizados pela frequência acumulada, com método explicitado como adaptação.
- As entradas podem ser operadas por teclado.
- Cada atividade apresenta objetivo e previsão orientadora antes da manipulação.
- As Etapas 6 e 7 apresentam interpretação dinâmica que não transforma padrões descritivos em conclusões automáticas.
- A jornada inclui uma síntese de transferência para decisões de pesquisa, com limites para interpretação e exclusão de valores atípicos.

## Dados

Os valores iniciais e as frequências são simulados e foram escolhidos apenas para demonstração. Não são dados empíricos nem reproduzem os valores do programa original.

## Limites de interpretação

A comparação entre média e mediana pode ajudar a perceber a influência de valores extremos e diferenças de centralidade. A coincidência entre média e mediana, isoladamente, não demonstra simetria. A escolha da medida mais adequada depende da distribuição e da pergunta de pesquisa.

## Adaptação e procedência

A Etapa 1 adapta o conceito de média como ponto de equilíbrio descrito no Programa 1. A Etapa 2 adapta a comparação entre média e mediana e a manipulação de 15 observações descritas no Programa 2. A Etapa 3 adapta o objetivo do Programa 3, que investiga como o formato da distribuição altera média e mediana. A Etapa 4 adapta o Programa 4, que apresenta a soma dos quadrados dos desvios, divide pelo número de observações e extrai a raiz quadrada para obter o desvio padrão. A Etapa 5 adapta o Programa 5, que compara o desvio padrão com os quartis e a mediana em uma amostra de 15 observações. A Etapa 6 adapta o Programa 6, que investiga o efeito do formato de uma distribuição de frequências sobre o desvio padrão e os quartis. A Etapa 7 adapta o Programa 7, que apresenta o diagrama de caixa associado ao histograma, com mediana, quartis, limites e valores atípicos. Código, dados iniciais, controles, visualização e textos da interface são implementação independente deste repositório; não são reutilizados executáveis, código ou imagens originais.
