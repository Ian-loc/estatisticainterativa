# Jornada 01 — Medindo Tendências

**Referência:** Thiago F. Rangel, Curso de Estatística para Pesquisa Científica, aula Medindo Tendências.  
**Fonte:** https://estat.bio.br/descrip.html  
**Estado:** três primeiras explorações implementadas; validação pedagógica humana pendente.

## Escopo da jornada

A aula original organiza a investigação em medidas de centralidade, medidas de variabilidade e representação gráfica. Esta entrega cobre as três primeiras explorações de centralidade. Desvio padrão, quantis e boxplot permanecem como etapas posteriores.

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

## Critérios de aceitação

- Alterar uma frequência atualiza média ponderada, mediana e total de observações.
- A média ponderada é calculada pela soma dos produtos valor × frequência dividida pela frequência total.
- A mediana ponderada é correta para totais pares e ímpares.
- Frequências devem ser inteiros não negativos; uma distribuição sem observações não produz medidas.
- Os exemplos simétrico e assimétricos apresentam relações esperadas entre média e mediana.
- Os dados são identificados como simulados.
- As entradas podem ser operadas por teclado.

## Dados

Os valores iniciais e as frequências são simulados e foram escolhidos apenas para demonstração. Não são dados empíricos nem reproduzem os valores do programa original.

## Limites de interpretação

A comparação entre média e mediana pode ajudar a perceber a influência de valores extremos e diferenças de centralidade. A coincidência entre média e mediana, isoladamente, não demonstra simetria. A escolha da medida mais adequada depende da distribuição e da pergunta de pesquisa.

## Adaptação e procedência

A Etapa 1 adapta o conceito de média como ponto de equilíbrio descrito no Programa 1. A Etapa 2 adapta a comparação entre média e mediana e a manipulação de 15 observações descritas no Programa 2. A Etapa 3 adapta o objetivo do Programa 3, que investiga como o formato da distribuição altera média e mediana. Código, dados iniciais, controles, visualização e textos da interface são implementação independente deste repositório; não são reutilizados executáveis, código ou imagens originais.
