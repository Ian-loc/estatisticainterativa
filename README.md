# Estatística Interativa

Ambiente web próprio para ensinar estatística aplicada à investigação científica por meio de **jornadas de investigação, experimentação e simulações interativas**.

## Direção do projeto

O **Curso de Estatística para Pesquisa Científica**, de **Dr. Thiago F. Rangel (Universidade Federal de Goiás)**, é a referência pedagógica central. O projeto reconhece a autoria e a procedência dos materiais originais e desenvolve uma implementação web própria para as simulações.

A proposta não é converter executáveis Windows nem reproduzir a interface original. É transformar objetivos conceituais e experiências pedagógicas em módulos web independentes, com código próprio, cálculos transparentes, acessibilidade e testes.

- Curso de referência: https://estat.bio.br/
- Autor e informações institucionais: https://estat.bio.br/footer.html
- Referência inicial para a primeira jornada — *Medindo Tendências*: https://estat.bio.br/descrip.html

## Princípios

1. **Aprendizagem por investigação:** cada jornada parte de uma pergunta, convida a formular uma previsão, permite explorar uma simulação e termina com interpretação e transferência para problemas científicos.
2. **Autoria e procedência:** conteúdos inspirados no curso original identificam autor, aula, programa e fonte. Atribuição não será tratada como licença para copiar código ou materiais.
3. **Implementação própria:** cálculos, componentes, visualizações e interações serão desenvolvidos neste repositório.
4. **Rigor estatístico:** fórmulas, pressupostos, convenções e limites de interpretação serão explícitos e testados.
5. **Dados didáticos identificados:** dados simulados serão rotulados como tais e nunca apresentados como evidência empírica.
6. **Acessibilidade:** nenhuma atividade dependerá exclusivamente de arrastar elementos; controles por teclado, entradas numéricas e alternativas textuais serão previstos.
7. **Progressão modular:** os módulos poderão ser combinados em jornadas maiores sem perder sua unidade conceitual.

## Primeiro incremento

A primeira jornada proposta é **Medindo Tendências**, começando pela investigação do valor de referência que equilibra os desvios de um conjunto de observações. O escopo inicial contempla média, mediana, variabilidade, quantis e boxplot, conforme a organização pedagógica da aula original.

O catálogo completo do curso é mais amplo do que o conjunto de executáveis inventariados até aqui. A cobertura será ampliada de forma incremental, sem presumir que cada tema do curso já tenha uma simulação disponível.

## Tecnologia

A aplicação será construída com React, TypeScript e Vite. A camada estatística ficará separada da interface e terá testes automatizados. Bibliotecas de visualização ou dependências adicionais só serão introduzidas quando houver necessidade demonstrada.

## Desenvolvimento local

Depois de clonar o repositório:

```bash
npm install
npm run dev
```

Comandos de qualidade:

```bash
npm test
npm run build
```

## Estado

Fundação do projeto em implantação. Ainda não há publicação/deploy público da aplicação. O trabalho inicial será revisado por pull request antes de integrar à branch `main`.

Consulte [o termo de abertura](docs/PROJECT_CHARTER.md), [o modelo pedagógico](docs/PEDAGOGICAL_MODEL.md), [a política de autoria e procedência](docs/SOURCES_AND_ATTRIBUTION.md) e [o roteiro de desenvolvimento](docs/ROADMAP.md).

---

## Referência pedagógica e atribuição

RANGEL, Thiago F. **Curso de Estatística para Pesquisa Científica**. Universidade Federal de Goiás. Disponível em: https://estat.bio.br/. Acesso em 7 dez. 2026.

A página do curso informa que os vídeos são de livre uso e distribuição desde que o autor seja creditado. Essa informação será aplicada aos vídeos conforme os termos apresentados pelo autor; não será presumida como licença geral para executáveis, código-fonte, textos, imagens ou outros materiais. Consulte a política de autoria e procedência antes de reutilizar qualquer material.
