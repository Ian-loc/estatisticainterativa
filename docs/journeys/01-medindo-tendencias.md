# Jornada 01 — Onde está o ponto de equilíbrio?

**Referência:** Thiago F. Rangel, Curso de Estatística para Pesquisa Científica, aula Medindo Tendências, Programa 1 — Buscando o Valor da Média.  
**Fonte:** https://estat.bio.br/descrip.html  
**Estado:** protótipo inicial.

## Pergunta

Qual valor de referência equilibra a soma dos desvios de um conjunto de observações?

## Objetivo

Compreender a média aritmética como o valor de referência para o qual a soma dos desvios assinados das observações é zero.

## Exploração

O estudante altera 15 observações e move o valor de referência. A interface mostra a posição dos dados, a média e a soma dos desvios em relação à referência. A interação usa controles numéricos e deslizantes acessíveis, em vez de depender exclusivamente de arrastar elementos.

## Definição

Para observações x₁, ..., xₙ, a média é:

x̄ = (x₁ + ... + xₙ) / n

Para um valor de referência c, a soma dos desvios assinados é:

D(c) = Σ(xᵢ − c) = n(x̄ − c)

Logo, D(c) = 0 quando c = x̄.

## Dados

Os 15 valores iniciais da implementação são simulados e foram escolhidos apenas para a demonstração. Não são os valores do programa original, nem dados empíricos.

## Critérios de aceitação

- Alterar uma observação atualiza a média e a soma dos desvios.
- Alterar a referência atualiza a soma dos desvios.
- Quando referência e média coincidem, a soma é zero dentro da tolerância numérica.
- O estudante consegue operar todos os controles por teclado.
- O gráfico tem descrição textual.
- A interface identifica os dados como simulados.

## Limites

A experiência demonstra uma propriedade algébrica da média. Não demonstra que a média seja sempre a medida de tendência central mais adequada. A escolha entre média, mediana ou outras medidas depende da distribuição, dos valores extremos e da pergunta de pesquisa.

## Adaptação

A ideia de investigar a média como ponto de equilíbrio vem da aula original. Código, dados iniciais, controles, visualização e textos da interface são implementação independente deste repositório.
