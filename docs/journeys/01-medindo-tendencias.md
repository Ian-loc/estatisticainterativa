# Jornada 01 — Medindo Tendências

**Referência:** Thiago F. Rangel, Curso de Estatística para Pesquisa Científica, aula Medindo Tendências.  
**Fonte:** https://estat.bio.br/descrip.html  
**Estado:** cinco explorações implementadas; validação pedagógica humana pendente.

## Escopo da jornada

A aula original organiza a investigação em medidas de centralidade, medidas de variabilidade e representação gráfica. Esta entrega cobre três explorações de centralidade e duas de variabilidade: desvio padrão e comparação com quartis. A análise de desvio padrão e quantis em distribuições de frequências e o boxplot permanecem como etapas posteriores.

## Etapa 1 — Buscando o valor da média

### Pergunta

Qual valor de referência equilibra a soma dos desvios de um conjunto de observações?

### Objetivo

Compreender a média aritmética como o valor de referência para o qual a soma dos desvios assinados das observações é zero.

### Exploração

O estudante altera 15 observações e move o valor de referência. A interface mostra a posição dos dados, a média e a soma dos desvios em relação à referência. A interação usa controles numéricos e deslizantes acessíveis, em vez de depender exclusivamente de arrastar elementos.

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
- As entradas podem ser operadas por teclado.

## Dados

Os valores iniciais e as frequências são simulados e foram escolhidos apenas para demonstração. Não são dados empíricos nem reproduzem os valores do programa original.

## Limites de interpretação

A comparação entre média e mediana pode ajudar a perceber a influência de valores extremos e diferenças de centralidade. A coincidência entre média e mediana, isoladamente, não demonstra simetria. A escolha da medida mais adequada depende da distribuição e da pergunta de pesquisa.

## Adaptação e procedência

A Etapa 1 adapta o conceito de média como ponto de equilíbrio descrito no Programa 1. A Etapa 2 adapta a comparação entre média e mediana e a manipulação de 15 observações descritas no Programa 2. A Etapa 3 adapta o objetivo do Programa 3, que investiga como o formato da distribuição altera média e mediana. A Etapa 4 adapta o Programa 4, que apresenta a soma dos quadrados dos desvios, divide pelo número de observações e extrai a raiz quadrada para obter o desvio padrão. A Etapa 5 adapta o Programa 5, que compara o desvio padrão com os quartis e a mediana em uma amostra de 15 observações. Código, dados iniciais, controles, visualização e textos da interface são implementação independente deste repositório; não são reutilizados executáveis, código ou imagens originais.
