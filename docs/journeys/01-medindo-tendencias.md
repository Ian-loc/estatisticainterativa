# Jornada 01 — Medindo Tendências

**Referência:** Thiago F. Rangel, Curso de Estatística para Pesquisa Científica, aula Medindo Tendências.  
**Fonte:** https://estat.bio.br/descrip.html  
**Estado:** primeira e segunda explorações implementadas; validação pedagógica humana pendente.

## Escopo da jornada

A aula original organiza a investigação em medidas de centralidade, medidas de variabilidade e representação gráfica. Esta entrega cobre as duas primeiras explorações de centralidade. Variância, desvio padrão, quantis e boxplot permanecem como etapas posteriores.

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

### Critérios de aceitação

- Alterar uma observação atualiza média e mediana.
- A média é calculada pela soma dos valores dividida pelo número de observações.
- A mediana é calculada após ordenar uma cópia dos valores, sem modificar a amostra original.
- A mediana é correta para amostras pares e ímpares.
- O gráfico distingue média, mediana e valor de referência.
- Os controles podem ser operados por teclado.
- Os dados são identificados como simulados.

## Dados

Os 15 valores iniciais da implementação são simulados e foram escolhidos apenas para demonstração. Não são os valores do programa original, nem dados empíricos.

## Limites de interpretação

A comparação entre média e mediana pode ajudar a perceber a influência de valores extremos e diferenças de centralidade. A coincidência entre média e mediana, isoladamente, não demonstra simetria. A escolha da medida mais adequada depende da distribuição e da pergunta de pesquisa.

## Adaptação e procedência

A Etapa 1 adapta o conceito de média como ponto de equilíbrio descrito no Programa 1. A Etapa 2 adapta a comparação entre média e mediana e a manipulação de 15 observações descritas no Programa 2. Código, dados iniciais, controles, visualização e textos da interface são implementação independente deste repositório; não são reutilizados executáveis, código ou imagens originais.
