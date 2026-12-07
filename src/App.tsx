import { useState } from "react";
import { arithmeticMean, median, sumOfSignedDeviations } from "./lib/statistics";

const initialValues = [6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];

function format(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 2,
  }).format(value);
}

function xPosition(value: number, domainMax: number): number {
  return 40 + (value / domainMax) * 520;
}

export function App() {
  const [values, setValues] = useState(initialValues);
  const [reference, setReference] = useState(12);
  const mean = arithmeticMean(values);
  const medianValue = median(values);
  const deviationSum = sumOfSignedDeviations(values, reference);
  const balanced = Math.abs(deviationSum) < 1e-9;
  const domainMax = Math.max(
    30,
    Math.ceil(Math.max(...values, reference) / 10) * 10,
  );

  const comparisonInterpretation =
    Math.abs(mean - medianValue) < 1e-9
      ? "Nesta configuração, média e mediana coincidem. Isso não demonstra, isoladamente, que a distribuição seja simétrica."
      : mean > medianValue
        ? "A média está acima da mediana. Examine se observações altas e distantes do grupo estão influenciando o resultado."
        : "A média está abaixo da mediana. Examine se observações baixas e distantes do grupo estão influenciando o resultado.";

  function updateValue(index: number, nextValue: number) {
    if (!Number.isFinite(nextValue)) return;
    const bounded = Math.min(60, Math.max(0, nextValue));
    setValues((current) =>
      current.map((value, i) => (i === index ? bounded : value)),
    );
  }

  return (
    <main className="page">
      <header className="header">
        <p className="eyebrow">Aprendizagem estatística por investigação</p>
        <h1>Estatística Interativa</h1>
        <p>
          Investigue perguntas científicas, explore dados e observe como os
          conceitos estatísticos se comportam.
        </p>
      </header>

      <section className="journey" aria-labelledby="journey-title">
        <div className="journey-topline">
          <p className="eyebrow">Jornada 01 · Medindo Tendências</p>
          <span className="tag">Dados simulados</span>
        </div>
        <h2 id="journey-title">Onde está o ponto de equilíbrio?</h2>

        <div className="question">
          <strong>Pergunta investigativa</strong>
          <p>
            Qual valor de referência equilibra a soma dos desvios de um conjunto
            de observações?
          </p>
          <span>
            Antes de explorar, faça uma previsão: o que acontece com a soma dos
            desvios quando o valor de referência aumenta ou diminui?
          </span>
        </div>

        <div className="workspace">
          <section className="controls" aria-labelledby="observations-title">
            <div className="section-heading">
              <div>
                <h3 id="observations-title">Explore as observações</h3>
                <p>Altere os valores e acompanhe as medidas.</p>
              </div>
              <span className="count">{values.length} observações</span>
            </div>

            <div className="values-grid">
              {values.map((value, index) => (
                <label className="value-control" key={index}>
                  <span>Valor {index + 1}</span>
                  <input
                    type="number"
                    min="0"
                    max="60"
                    step="0.5"
                    value={value}
                    onChange={(event) =>
                      updateValue(index, event.currentTarget.valueAsNumber)
                    }
                  />
                </label>
              ))}
            </div>

            <div className="reference">
              <div className="reference-label">
                <label htmlFor="reference">Valor de referência (c)</label>
                <output htmlFor="reference">{format(reference)}</output>
              </div>
              <input
                id="reference"
                type="range"
                min="0"
                max="60"
                step="0.5"
                value={reference}
                onChange={(event) => setReference(Number(event.currentTarget.value))}
              />
              <div className="range-ends"><span>0</span><span>60</span></div>
            </div>

            <div className="plot">
              <svg viewBox="0 0 600 126" role="img" aria-labelledby="plot-title plot-desc">
                <title id="plot-title">Observações, média, mediana e referência</title>
                <desc id="plot-desc">
                  Os círculos representam as observações. A linha azul contínua
                  indica a média, a linha verde tracejada indica a mediana e a
                  linha terracota pontilhada indica o valor de referência.
                </desc>
                <line x1="40" y1="82" x2="560" y2="82" stroke="#aab6bf" strokeWidth="1.5" />
                {values.map((value, index) => (
                  <circle
                    key={index}
                    cx={xPosition(value, domainMax)}
                    cy={26 + (index % 4) * 12}
                    r="5.5"
                    fill="#527d91"
                    stroke="#fff"
                    strokeWidth="1.5"
                  />
                ))}
                <line
                  x1={xPosition(medianValue, domainMax)}
                  y1="12"
                  x2={xPosition(medianValue, domainMax)}
                  y2="88"
                  stroke="#2d795b"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1={xPosition(mean, domainMax)}
                  y1="12"
                  x2={xPosition(mean, domainMax)}
                  y2="88"
                  stroke="#244e68"
                  strokeWidth="2.5"
                />
                <line
                  x1={xPosition(reference, domainMax)}
                  y1="12"
                  x2={xPosition(reference, domainMax)}
                  y2="88"
                  stroke="#b45d35"
                  strokeWidth="2.5"
                  strokeDasharray="2 4"
                />
                <text x="40" y="110" fontSize="12" fill="#5d6b75">0</text>
                <text x="300" y="110" textAnchor="middle" fontSize="12" fill="#5d6b75">{format(domainMax / 2)}</text>
                <text x="560" y="110" textAnchor="end" fontSize="12" fill="#5d6b75">{format(domainMax)}</text>
              </svg>
              <div className="legend">
                <span><i className="dot" /> Observações</span>
                <span><i className="line mean-line" /> Média</span>
                <span><i className="line median-line" /> Mediana</span>
                <span><i className="line reference-line" /> Referência</span>
              </div>
            </div>
          </section>

          <aside className="results" aria-live="polite">
            <h3>O que os dados mostram</h3>
            <div className="metric">
              <span>Número de observações</span>
              <strong>{values.length}</strong>
            </div>
            <div className="metric">
              <span>Média aritmética</span>
              <strong>{format(mean)}</strong>
            </div>
            <div className="metric">
              <span>Mediana</span>
              <strong>{format(medianValue)}</strong>
            </div>
            <div className="metric highlighted">
              <span>Soma dos desvios em relação a c</span>
              <strong>{format(deviationSum)}</strong>
            </div>
            <p className={balanced ? "feedback balanced" : "feedback"}>
              {balanced
                ? "Equilíbrio encontrado: a soma dos desvios é zero."
                : deviationSum > 0
                  ? "A referência está abaixo da média; a soma dos desvios é positiva."
                  : "A referência está acima da média; a soma dos desvios é negativa."}
            </p>
          </aside>
        </div>

        <div className="reflection">
          <h3>Etapa 1 · Buscando o valor da média</h3>
          <p>
            Ajuste a referência até a soma dos desvios chegar a zero. Depois,
            altere uma observação e investigue como o ponto de equilíbrio se
            desloca.
          </p>
          <p className="formula">
            Para cada observação, o desvio é xᵢ − c. A soma se anula quando c
            coincide com a média aritmética.
          </p>
        </div>

        <section className="comparison" aria-labelledby="comparison-title">
          <p className="eyebrow">Etapa 2 · A média e a mediana</p>
          <h3 id="comparison-title">
            Uma observação distante altera as duas medidas da mesma forma?
          </h3>
          <p className="comparison-intro">
            Use os mesmos 15 valores acima. Altere uma observação para um valor
            muito distante das demais e compare o deslocamento da média e da
            mediana.
          </p>
          <div className="comparison-metrics">
            <div className="comparison-metric">
              <span>Média</span>
              <strong>{format(mean)}</strong>
              <p>Considera a magnitude de todas as observações.</p>
            </div>
            <div className="comparison-metric">
              <span>Mediana</span>
              <strong>{format(medianValue)}</strong>
              <p>É o valor central depois de ordenar as observações.</p>
            </div>
          </div>
          <p className="comparison-feedback">{comparisonInterpretation}</p>
          <p className="formula">
            Com 15 observações, a mediana é a 8ª observação depois da ordenação.
            Para uma amostra com número par de valores, é a média dos dois
            valores centrais.
          </p>
        </section>
      </section>

      <footer className="footer">
        <p>
          Referência pedagógica: Dr. Thiago F. Rangel, Curso de Estatística para
          Pesquisa Científica, aula Medindo Tendências, Programas 1 e 2.
          {" "}<a href="https://estat.bio.br/descrip.html" target="_blank" rel="noreferrer">
            Consultar a aula original
          </a>.
        </p>
        <p>
          Implementação independente. Os valores desta experiência são
          simulados e não representam observações empíricas.
        </p>
      </footer>
    </main>
  );
}
