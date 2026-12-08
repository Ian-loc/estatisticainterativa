import { useState } from "react";
import { SharedEditor } from "./components/SharedEditor";
import {
  arithmeticMean,
  median,
  quartilesByNearestRank,
  standardDeviation,
  sumOfSignedDeviations,
  sumSquaredDeviations,
  variance,
  weightedBoxplotSummary,
  weightedMean,
  weightedMedian,
  weightedQuartilesByNearestRank,
  weightedStandardDeviation,
  weightedSumSquaredDeviations,
  weightedVariance,
} from "./lib/statistics";

const initialValues = [6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];
const distributionValues = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const symmetricFrequencies = [1, 3, 6, 10, 14, 10, 6, 3, 1];
const rightSkewedFrequencies = [20, 14, 10, 7, 4, 2, 1, 1, 1];
const leftSkewedFrequencies = [1, 1, 1, 2, 4, 7, 10, 14, 20];

function format(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 2,
  }).format(value);
}

function xPosition(value: number, domainMax: number): number {
  return 40 + (value / domainMax) * 520;
}

function distributionXPosition(value: number): number {
  return 50 + ((value - 1) / 8) * 500;
}

function dispersionXPosition(value: number, domainMin: number, domainMax: number): number {
  return 40 + ((value - domainMin) / (domainMax - domainMin)) * 520;
}

function frequencyVariabilityXPosition(value: number, domainMin: number, domainMax: number): number {
  return 40 + ((value - domainMin) / (domainMax - domainMin)) * 520;
}

export function App() {
  const [values, setValues] = useState(initialValues);
  const [valueDrafts, setValueDrafts] = useState(initialValues.map(String));
  const [reference, setReference] = useState(12);
  const [frequencies, setFrequencies] = useState(symmetricFrequencies);
  const [frequencyDrafts, setFrequencyDrafts] = useState(symmetricFrequencies.map(String));
  const selectedFrequencyPreset =
    frequencies.every((frequency, index) => frequency === symmetricFrequencies[index])
      ? "symmetric"
      : frequencies.every((frequency, index) => frequency === rightSkewedFrequencies[index])
        ? "right"
        : frequencies.every((frequency, index) => frequency === leftSkewedFrequencies[index])
          ? "left"
          : null;
  const mean = arithmeticMean(values);
  const medianValue = median(values);
  const quartileValues = quartilesByNearestRank(values);
  const firstQuartile = quartileValues.q1;
  const thirdQuartile = quartileValues.q3;
  const interquartileRange = thirdQuartile - firstQuartile;
  const squaredDeviationSum = sumSquaredDeviations(values);
  const varianceValue = variance(values);
  const standardDeviationValue = standardDeviation(values);
  const standardDeviationLower = mean - standardDeviationValue;
  const standardDeviationUpper = mean + standardDeviationValue;
  const dispersionDomainMin = Math.floor(Math.min(0, standardDeviationLower));
  const dispersionDomainMax = Math.ceil(Math.max(60, standardDeviationUpper));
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

  const totalFrequency = frequencies.reduce((sum, frequency) => sum + frequency, 0);
  const maximumFrequency = Math.max(1, ...frequencies);
  const distributionMean =
    totalFrequency > 0 ? weightedMean(distributionValues, frequencies) : null;
  const distributionMedian =
    totalFrequency > 0 ? weightedMedian(distributionValues, frequencies) : null;
  const distributionSquaredDeviationSum =
    totalFrequency > 0
      ? weightedSumSquaredDeviations(distributionValues, frequencies)
      : null;
  const distributionVariance =
    totalFrequency > 0 ? weightedVariance(distributionValues, frequencies) : null;
  const distributionStandardDeviation =
    totalFrequency > 0
      ? weightedStandardDeviation(distributionValues, frequencies)
      : null;
  const distributionQuartiles =
    totalFrequency >= 4
      ? weightedQuartilesByNearestRank(distributionValues, frequencies)
      : null;
  const distributionQ1 = distributionQuartiles?.q1 ?? null;
  const distributionQ3 = distributionQuartiles?.q3 ?? null;
  const distributionIQR =
    distributionQ1 !== null && distributionQ3 !== null
      ? distributionQ3 - distributionQ1
      : null;
  const distributionBoxplot =
    totalFrequency >= 4
      ? weightedBoxplotSummary(distributionValues, frequencies)
      : null;
  const distributionBoxplotOutlierCount =
    distributionBoxplot?.outliers.reduce((sum, item) => sum + item.frequency, 0) ?? 0;
  const distributionVariabilityInterpretation =
    totalFrequency === 0
      ? "Defina frequências positivas para comparar as medidas de dispersão e posição."
      : distributionMean !== null && distributionMedian !== null && distributionMean > distributionMedian
        ? "A média está acima da mediana. Esse padrão é compatível com influência de valores mais altos; confira a cauda no gráfico de frequências. O desvio padrão incorpora todos os desvios quadráticos, enquanto Q1 e Q3 representam os quantis de 25% e 75%; com valores repetidos, a proporção incluída nesse intervalo pode superar 50%."
        : distributionMean !== null && distributionMedian !== null && distributionMean < distributionMedian
          ? "A média está abaixo da mediana. Esse padrão é compatível com influência de valores mais baixos; confira a cauda no gráfico de frequências. O desvio padrão incorpora todos os desvios quadráticos, enquanto Q1 e Q3 representam os quantis de 25% e 75%; com valores repetidos, a proporção incluída nesse intervalo pode superar 50%."
          : "A média e a mediana coincidem nesta configuração. Isso, isoladamente, não prova simetria. Observe o gráfico de frequências e o intervalo Q1–Q3; o desvio padrão usa todos os desvios quadráticos, enquanto os quartis dependem das posições acumuladas.";
  const boxplotInterpretation =
    distributionBoxplot === null
      ? "São necessárias pelo menos quatro observações para interpretar o diagrama de caixa."
      : distributionBoxplotOutlierCount === 0
        ? "Nesta configuração, nenhuma observação ultrapassa as cercas de Tukey. Isso significa apenas que nenhum valor cruzou este critério; não prova ausência de valores extremos."
        : distributionBoxplotOutlierCount === 1
          ? "Uma observação ultrapassa as cercas de Tukey. Investigue seu valor, a proveniência e o contexto de medição antes de classificá-la como erro ou considerar sua exclusão."
          : `${distributionBoxplotOutlierCount} observações ultrapassam as cercas de Tukey. Investigue seus valores, a proveniência e o contexto de medição antes de classificá-las como erros ou considerar sua exclusão.`;
  const distributionVariabilityDomainMin =
    distributionMean !== null && distributionStandardDeviation !== null
      ? Math.min(1, Math.floor(distributionMean - distributionStandardDeviation))
      : 1;
  const distributionVariabilityDomainMax =
    distributionMean !== null && distributionStandardDeviation !== null
      ? Math.max(9, Math.ceil(distributionMean + distributionStandardDeviation))
      : 9;

  const distributionInterpretation =
    distributionMean === null || distributionMedian === null
      ? "Aumente pelo menos uma frequência para calcular as medidas."
      : Math.abs(distributionMean - distributionMedian) < 1e-9
        ? "Média e mediana coincidem nesta configuração. Isso, isoladamente, não comprova que a distribuição seja simétrica."
        : distributionMean > distributionMedian
          ? "A média ficou acima da mediana. Observe se os valores altos formam uma cauda à direita e deslocam a média."
          : "A média ficou abaixo da mediana. Observe se os valores baixos formam uma cauda à esquerda e deslocam a média.";

  function updateValue(index: number, nextValue: number) {
    if (!Number.isFinite(nextValue)) return;
    const bounded = Math.min(60, Math.max(0, nextValue));
    setValues((current) =>
      current.map((value, i) => (i === index ? bounded : value)),
    );
  }

  function updateFrequency(index: number, nextFrequency: number) {
    if (!Number.isFinite(nextFrequency)) return;
    const bounded = Math.min(30, Math.max(0, Math.round(nextFrequency)));
    setFrequencies((current) =>
      current.map((frequency, i) => (i === index ? bounded : frequency)),
    );
  }

  function updateValueDraft(index: number, rawValue: string) {
    setValueDrafts((current) =>
      current.map((draft, i) => (i === index ? rawValue : draft)),
    );
    if (rawValue.trim() === "") return;
    const parsed = Number(rawValue);
    if (Number.isFinite(parsed)) updateValue(index, parsed);
  }

  function commitValueDraft(index: number) {
    setValueDrafts((current) =>
      current.map((draft, i) => (i === index ? String(values[i]) : draft)),
    );
  }

  function updateFrequencyDraft(index: number, rawValue: string) {
    setFrequencyDrafts((current) =>
      current.map((draft, i) => (i === index ? rawValue : draft)),
    );
    if (rawValue.trim() === "") return;
    const parsed = Number(rawValue);
    if (Number.isFinite(parsed)) updateFrequency(index, parsed);
  }

  function commitFrequencyDraft(index: number) {
    setFrequencyDrafts((current) =>
      current.map((draft, i) => (i === index ? String(frequencies[i]) : draft)),
    );
  }

  function applyFrequencies(nextFrequencies: number[]) {
    setFrequencies(nextFrequencies);
    setFrequencyDrafts(nextFrequencies.map(String));
  }

  function resetObservations() {
    setValues([...initialValues]);
    setValueDrafts(initialValues.map(String));
  }

  function resetFrequencies() {
    applyFrequencies([...symmetricFrequencies]);
  }

  const observationEditorProps = {
    kind: "observations" as const,
    drafts: valueDrafts,
    onChange: updateValueDraft,
    onBlur: commitValueDraft,
    onReset: resetObservations,
  };
  const frequencyEditorProps = {
    kind: "frequencies" as const,
    drafts: frequencyDrafts,
    onChange: updateFrequencyDraft,
    onBlur: commitFrequencyDraft,
    onReset: resetFrequencies,
    presets: [
      { label: "Aplicar exemplo simétrico", active: selectedFrequencyPreset === "symmetric", apply: () => applyFrequencies(symmetricFrequencies) },
      { label: "Aplicar assimetria à direita", active: selectedFrequencyPreset === "right", apply: () => applyFrequencies(rightSkewedFrequencies) },
      { label: "Aplicar assimetria à esquerda", active: selectedFrequencyPreset === "left", apply: () => applyFrequencies(leftSkewedFrequencies) },
    ],
  };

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
              {values.map((_, index) => (
                <label className="value-control" key={index}>
                  <span>Valor {index + 1}</span>
                  <input
                    type="number"
                    min="0"
                    max="60"
                    step="0.5"
                    value={valueDrafts[index]}
                    onChange={(event) =>
                      updateValueDraft(index, event.currentTarget.value)
                    }
                    onBlur={() => commitValueDraft(index)}
                  />
                </label>
              ))}
            </div>

            <button type="button" className="reset-data" onClick={() => { resetObservations(); setReference(12); }}>Restaurar experimento inicial</button>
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
                step="any"
                value={reference}
                onChange={(event) => setReference(Number(event.currentTarget.value))}
              />
              <div className="range-ends"><span>0</span><span>60</span></div>
              <button type="button" className="reference-exact" onClick={() => setReference(mean)}>
                Conferir equilíbrio na média exata
              </button>
              <p className="reference-precision">Explore primeiro com o controle. Depois, confira o equilíbrio exato; valores exibidos são arredondados.</p>
            </div>

            <div className="plot" role="region" aria-label="Gráfico das observações e medidas de centralidade" tabIndex={0}>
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
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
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
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> identificar a média como o valor de referência que torna zero a soma dos desvios assinados.</p>
          </div>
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
            Use os 15 valores compartilhados com a primeira atividade. Altere uma observação para um valor
            muito distante das demais e compare o deslocamento da média e da
            mediana.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> comparar a sensibilidade da média e da mediana a observações extremas.</p>
            <p><strong>Previsão:</strong> qual medida deve se deslocar mais se o maior valor ficar muito distante dos demais?</p>
          </div>
          <SharedEditor {...observationEditorProps} />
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

        <section className="distribution" aria-labelledby="distribution-title">
          <p className="eyebrow">Etapa 3 · A média e a mediana de uma distribuição</p>
          <h3 id="distribution-title">
            Como o formato da distribuição altera as medidas de centralidade?
          </h3>
          <p className="distribution-intro">
            Agora, em vez de editar cada observação, altere a frequência dos
            valores. Compare uma distribuição simétrica com distribuições que
            apresentam caudas mais longas em um dos lados.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> observar como a forma da distribuição afeta a posição da média e da mediana.</p>
            <p><strong>Previsão:</strong> se as frequências aumentarem nos valores altos, qual medida tende a se deslocar mais?</p>
          </div>

          <div className="preset-buttons" role="group" aria-label="Exemplos de distribuição">
            <button
              type="button"
              aria-pressed={selectedFrequencyPreset === "symmetric"}
              onClick={() => applyFrequencies(symmetricFrequencies)}
            >
              Simétrica
            </button>
            <button
              type="button"
              aria-pressed={selectedFrequencyPreset === "right"}
              onClick={() => applyFrequencies(rightSkewedFrequencies)}
            >
              Cauda à direita
            </button>
            <button
              type="button"
              aria-pressed={selectedFrequencyPreset === "left"}
              onClick={() => applyFrequencies(leftSkewedFrequencies)}
            >
              Cauda à esquerda
            </button>
          </div>

          <button type="button" className="reset-data" onClick={resetFrequencies}>Restaurar frequências iniciais</button>
          <div className="distribution-workspace">
            <div className="frequency-controls">
              <div className="section-heading">
                <div>
                  <h4>Frequência de cada valor</h4>
                  <p>Altere as contagens para modificar a distribuição.</p>
                </div>
                <span className="count">n = {totalFrequency}</span>
              </div>
              <div className="frequency-grid">
                {distributionValues.map((value, index) => {
                  const relativeFrequency =
                    totalFrequency > 0
                      ? (frequencies[index] / totalFrequency) * 100
                      : 0;
                  return (
                    <label className="frequency-control" key={value}>
                      <span>Valor {value}</span>
                      <input
                        type="number"
                        min="0"
                        max="30"
                        step="1"
                        value={frequencyDrafts[index]}
                        onChange={(event) =>
                          updateFrequencyDraft(index, event.currentTarget.value)
                        }
                        onBlur={() => commitFrequencyDraft(index)}
                      />
                      <small>{format(relativeFrequency)}%</small>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="distribution-plot" role="region" aria-label="Gráfico de frequências de frequências e medidas de centralidade" tabIndex={0}>
              <svg viewBox="0 0 600 220" role="img" aria-labelledby="distribution-plot-title distribution-plot-desc">
                <title id="distribution-plot-title">Distribuição de frequências, média e mediana</title>
                <desc id="distribution-plot-desc">
                  As barras representam as frequências dos valores de um a nove.
                  A linha azul indica a média ponderada e a linha verde tracejada
                  indica a mediana calculada a partir das frequências.
                </desc>
                <line x1="50" y1="170" x2="550" y2="170" stroke="#aab6bf" strokeWidth="1.5" />
                {frequencies.map((frequency, index) => {
                  const height = (frequency / maximumFrequency) * 120;
                  const center = 50 + index * 62.5;
                  return (
                    <g key={distributionValues[index]}>
                      <rect
                        x={center - 17}
                        y={170 - height}
                        width="34"
                        height={height}
                        rx="3"
                        fill="#8ba99a"
                      />
                      <text
                        x={center}
                        y={Math.max(14, 164 - height)}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#53645a"
                      >
                        {frequency}
                      </text>
                      <text
                        x={center}
                        y="192"
                        textAnchor="middle"
                        fontSize="12"
                        fill="#5d6b75"
                      >
                        {distributionValues[index]}
                      </text>
                    </g>
                  );
                })}
                {distributionMedian !== null && (
                  <line
                    x1={distributionXPosition(distributionMedian)}
                    y1="20"
                    x2={distributionXPosition(distributionMedian)}
                    y2="170"
                    stroke="#2d795b"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                )}
                {distributionMean !== null && (
                  <line
                    x1={distributionXPosition(distributionMean)}
                    y1="20"
                    x2={distributionXPosition(distributionMean)}
                    y2="170"
                    stroke="#244e68"
                    strokeWidth="3"
                  />
                )}
                <text x="300" y="210" textAnchor="middle" fontSize="11" fill="#71808a">Valor</text>
              </svg>
              <div className="legend">
                <span><i className="bar-key" /> Frequência</span>
                <span><i className="line mean-line" /> Média</span>
                <span><i className="line median-line" /> Mediana</span>
                </div>
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
              </div>
            </div>

          <div className="distribution-results" aria-live="polite">
            <div className="distribution-metric">
              <span>Média ponderada</span>
              <strong>{distributionMean === null ? "—" : format(distributionMean)}</strong>
            </div>
            <div className="distribution-metric">
              <span>Mediana</span>
              <strong>{distributionMedian === null ? "—" : format(distributionMedian)}</strong>
            </div>
            <div className="distribution-metric">
              <span>Total de observações</span>
              <strong>{totalFrequency}</strong>
            </div>
          </div>
          <p className="distribution-feedback">{distributionInterpretation}</p>
          <p className="formula">
            A média ponderada é Σ(valor × frequência) / Σfrequências. A mediana
            é obtida pela posição central depois de considerar as frequências
            acumuladas.
          </p>
          <p className="distribution-note">
            Esta implementação usa nove valores discretos simulados para tornar
            os cálculos transparentes. A aula original utiliza um histograma de
            uma distribuição fictícia de estaturas; esta é uma adaptação
            didática, não uma reprodução dos dados ou do programa original.
          </p>
        </section>
        <section className="dispersion" aria-labelledby="dispersion-title">
          <p className="eyebrow">Etapa 4 · O desvio padrão</p>
          <h3 id="dispersion-title">
            Como resumir a dispersão das observações em torno da média?
          </h3>
          <p className="dispersion-intro">
            Use as mesmas 15 observações editáveis das etapas anteriores. Os
            desvios positivos e negativos se anulam quando somados; por isso,
            elevamos cada desvio ao quadrado, calculamos a média desses
            quadrados e extraímos a raiz quadrada.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> quantificar a dispersão em torno da média usando variância e desvio padrão.</p>
            <p><strong>Previsão:</strong> por que um desvio muito grande pesa mais na soma dos quadrados?</p>
          </div>

          <SharedEditor {...observationEditorProps} />
          <div className="dispersion-plot" role="region" aria-label="Gráfico de observações e faixa do desvio padrão" tabIndex={0}>
            <svg viewBox="0 0 600 224" role="img" aria-labelledby="dispersion-plot-title dispersion-plot-desc">
              <title id="dispersion-plot-title">Observações, média e faixa de um desvio padrão</title>
              <desc id="dispersion-plot-desc">
                Cada círculo representa uma observação. Círculos verdes estão
                acima da média, vermelhos abaixo e azuis sobre a média. A linha
                vertical marca a média e a barra branca horizontal representa
                a faixa entre média menos um desvio padrão e média mais um
                desvio padrão.
              </desc>
              <line x1="40" y1="174" x2="560" y2="174" stroke="#aab6bf" strokeWidth="1.5" />
              {values.map((value, index) => {
                const relation =
                  value > mean ? "acima da média" : value < mean ? "abaixo da média" : "igual à média";
                const pointColor =
                  value > mean ? "#2d795b" : value < mean ? "#b45d35" : "#527d91";
                return (
                  <circle
                    key={index}
                    cx={dispersionXPosition(value, dispersionDomainMin, dispersionDomainMax)}
                    cy={30 + (index % 5) * 18}
                    r="6"
                    fill={pointColor}
                    stroke="#fff"
                    strokeWidth="1.5"
                  >
                    <title>{"Observação " + (index + 1) + ": " + format(value) + ", " + relation}</title>
                  </circle>
                );
              })}
              <line
                x1={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y1="16"
                x2={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y2="156"
                stroke="#244e68"
                strokeWidth="2.5"
              />
              <text
                x={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y="13"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#244e68"
              >
                Média
              </text>
              <line
                x1={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y1="145"
                x2={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y2="145"
                stroke="#244e68"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y1="145"
                x2={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y2="145"
                stroke="#fff"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y1="133"
                x2={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y2="157"
                stroke="#244e68"
                strokeWidth="2"
              />
              <line
                x1={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y1="133"
                x2={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y2="157"
                stroke="#244e68"
                strokeWidth="2"
              />
              <text x="40" y="199" fontSize="12" fill="#5d6b75">{format(dispersionDomainMin)}</text>
              <text x="300" y="199" textAnchor="middle" fontSize="12" fill="#5d6b75">
                {format((dispersionDomainMin + dispersionDomainMax) / 2)}
              </text>
              <text x="560" y="199" textAnchor="end" fontSize="12" fill="#5d6b75">{format(dispersionDomainMax)}</text>
            </svg>
            <div className="legend">
              <span><i className="dot below-mean-key" /> Abaixo da média</span>
              <span><i className="dot above-mean-key" /> Acima da média</span>
              <span><i className="dot equal-mean-key" /> Igual à média</span>
              <span><i className="sd-range-key" /> Faixa média ± 1 DP</span>
                </div>
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
            </div>

          <div className="dispersion-results" aria-live="polite">
            <div className="dispersion-metric">
              <span>Média</span>
              <strong>{format(mean)}</strong>
            </div>
            <div className="dispersion-metric">
              <span>Soma dos quadrados dos desvios</span>
              <strong>{format(squaredDeviationSum)}</strong>
            </div>
            <div className="dispersion-metric">
              <span>Variância (divisor n)</span>
              <strong>{format(varianceValue)}</strong>
              <small>Unidade ao quadrado</small>
            </div>
            <div className="dispersion-metric">
              <span>Desvio padrão</span>
              <strong>{format(standardDeviationValue)}</strong>
              <small>Na unidade original dos dados</small>
            </div>
          </div>

          <div className="dispersion-range">
            <span>Faixa descritiva: média ± 1 desvio padrão</span>
            <strong>{format(standardDeviationLower)} a {format(standardDeviationUpper)}</strong>
          </div>

          <p className="dispersion-feedback">
            Como os desvios são elevados ao quadrado, observações muito afastadas
            da média exercem influência maior sobre o desvio padrão. Compare a
            faixa e a medida antes e depois de alterar um valor extremo.
          </p>
          <p className="formula">
            Variância = Σ(xᵢ − x̄)² / n. Desvio padrão = √Variância. A variância
            fica na unidade ao quadrado; o desvio padrão retorna à unidade
            original da variável.
          </p>
          <p className="dispersion-note">
            Esta experiência segue a convenção descrita no Programa 4: a soma
            dos quadrados é dividida pelo número de observações (n), sem a
            correção n − 1. A faixa média ± 1 desvio padrão é descritiva; não é
            um intervalo de confiança nem garante uma proporção fixa de
            observações para qualquer distribuição.
          </p>
        </section>

        <section className="quantiles" aria-labelledby="quantiles-title">
          <p className="eyebrow">Etapa 5 · O desvio padrão e os quartis</p>
          <h3 id="quantiles-title">
            Qual medida é mais sensível a uma observação extrema?
          </h3>
          <p className="quantiles-intro">
            Compare a faixa média ± 1 desvio padrão com a faixa entre o primeiro
            e o terceiro quartis. Altere uma observação distante das demais e
            acompanhe o que muda em cada medida.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> comparar uma medida baseada em todos os desvios com medidas baseadas em posições ordenadas.</p>
            <p><strong>Previsão:</strong> qual medida tende a mudar menos quando apenas o valor mais extremo aumenta?</p>
          </div>

          <SharedEditor {...observationEditorProps} />
          <div className="quantile-plot" role="region" aria-label="Comparação gráfica entre desvio padrão e quartis" tabIndex={0}>
            <svg viewBox="0 0 600 270" role="img" aria-labelledby="quantile-plot-title quantile-plot-desc">
              <title id="quantile-plot-title">Comparação entre desvio padrão e quartis</title>
              <desc id="quantile-plot-desc">
                Os círculos representam as observações. A linha vertical azul
                marca a média. A barra branca representa a faixa média mais ou
                menos um desvio padrão. A barra verde representa o intervalo
                entre Q1 e Q3, e o círculo rosa marca a mediana.
              </desc>
              <line x1="40" y1="228" x2="560" y2="228" stroke="#aab6bf" strokeWidth="1.5" />
              {values.map((value, index) => (
                <circle
                  key={index}
                  cx={dispersionXPosition(value, dispersionDomainMin, dispersionDomainMax)}
                  cy={28 + (index % 5) * 16}
                  r="5.5"
                  fill="#527d91"
                  stroke="#fff"
                  strokeWidth="1.5"
                >
                  <title>{"Observação " + (index + 1) + ": " + format(value)}</title>
                </circle>
              ))}
              <line
                x1={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y1="16"
                x2={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y2="190"
                stroke="#244e68"
                strokeWidth="2.5"
              />
              <text
                x={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y="13"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#244e68"
              >
                Média
              </text>
              <text
                x={(dispersionXPosition(firstQuartile, dispersionDomainMin, dispersionDomainMax) + dispersionXPosition(thirdQuartile, dispersionDomainMin, dispersionDomainMax)) / 2}
                y="126"
                textAnchor="middle"
                fontSize="11"
                fill="#2d795b"
              >
                Q1 — Q3
              </text>
              <line
                x1={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y1="178"
                x2={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y2="178"
                stroke="#244e68"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(standardDeviationLower, dispersionDomainMin, dispersionDomainMax)}
                y1="178"
                x2={dispersionXPosition(standardDeviationUpper, dispersionDomainMin, dispersionDomainMax)}
                y2="178"
                stroke="#fff"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(firstQuartile, dispersionDomainMin, dispersionDomainMax)}
                y1="140"
                x2={dispersionXPosition(thirdQuartile, dispersionDomainMin, dispersionDomainMax)}
                y2="140"
                stroke="#2d795b"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(firstQuartile, dispersionDomainMin, dispersionDomainMax)}
                y1="140"
                x2={dispersionXPosition(thirdQuartile, dispersionDomainMin, dispersionDomainMax)}
                y2="140"
                stroke="#fff"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1={dispersionXPosition(firstQuartile, dispersionDomainMin, dispersionDomainMax)}
                y1="128"
                x2={dispersionXPosition(firstQuartile, dispersionDomainMin, dispersionDomainMax)}
                y2="152"
                stroke="#2d795b"
                strokeWidth="2"
              />
              <line
                x1={dispersionXPosition(thirdQuartile, dispersionDomainMin, dispersionDomainMax)}
                y1="128"
                x2={dispersionXPosition(thirdQuartile, dispersionDomainMin, dispersionDomainMax)}
                y2="152"
                stroke="#2d795b"
                strokeWidth="2"
              />
              <circle
                cx={dispersionXPosition(medianValue, dispersionDomainMin, dispersionDomainMax)}
                cy="140"
                r="7"
                fill="#c45b8c"
                stroke="#fff"
                strokeWidth="2"
              >
                <title>{"Mediana: " + format(medianValue)}</title>
              </circle>
              <text
                x={dispersionXPosition(mean, dispersionDomainMin, dispersionDomainMax)}
                y="202"
                textAnchor="middle"
                fontSize="11"
                fill="#244e68"
              >
                Média ± 1 DP
              </text>
              <text x="40" y="253" fontSize="12" fill="#5d6b75">{format(dispersionDomainMin)}</text>
              <text x="300" y="253" textAnchor="middle" fontSize="12" fill="#5d6b75">
                {format((dispersionDomainMin + dispersionDomainMax) / 2)}
              </text>
              <text x="560" y="253" textAnchor="end" fontSize="12" fill="#5d6b75">{format(dispersionDomainMax)}</text>
            </svg>
            <div className="legend">
              <span><i className="dot" /> Observações</span>
              <span><i className="line mean-line" /> Média</span>
              <span><i className="sd-range-key" /> Média ± 1 DP</span>
              <span><i className="iqr-range-key" /> Q1 a Q3</span>
              <span><i className="median-key" /> Mediana</span>
                </div>
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
            </div>

          <div className="quantile-results" aria-live="polite">
            <div className="quantile-metric">
              <span>Desvio padrão</span>
              <strong>{format(standardDeviationValue)}</strong>
            </div>
            <div className="quantile-metric">
              <span>Primeiro quartil (Q1)</span>
              <strong>{format(firstQuartile)}</strong>
            </div>
            <div className="quantile-metric">
              <span>Mediana</span>
              <strong>{format(medianValue)}</strong>
            </div>
            <div className="quantile-metric">
              <span>Terceiro quartil (Q3)</span>
              <strong>{format(thirdQuartile)}</strong>
            </div>
            <div className="quantile-metric">
              <span>Intervalo interquartil (Q3 − Q1)</span>
              <strong>{format(interquartileRange)}</strong>
            </div>
          </div>

          <p className="quantiles-feedback">
            O desvio padrão é influenciado pela magnitude de todos os desvios,
            elevados ao quadrado. Os quartis dependem das posições na amostra
            ordenada e podem permanecer estáveis quando um valor extremo muda
            sem alterar essas posições.
          </p>
          <p className="formula">
            Intervalo interquartil = Q3 − Q1. Para esta amostra de 15
            observações, Q1 é a quarta menor observação e Q3 é a quarta maior.
          </p>
          <p className="quantiles-note">
            Existem diferentes convenções para calcular quartis. Esta
            implementação preserva a regra de posição descrita no Programa 5
            para n = 15; não usa interpolação entre observações.
          </p>
        </section>

        <section className="distribution-variability" aria-labelledby="distribution-variability-title">
          <p className="eyebrow">Etapa 6 · O desvio padrão e os quartis de uma distribuição</p>
          <h3 id="distribution-variability-title">
            Como a forma da distribuição altera a dispersão e os quartis?
          </h3>
          <p className="distribution-variability-intro">
            Modifique as frequências abaixo ou na etapa 3. As duas atividades
            compartilham a mesma distribuição e atualizam desvio padrão,
            primeiro quartil e terceiro quartil.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> relacionar a forma da distribuição à variabilidade e à posição dos quartis.</p>
            <p><strong>Previsão:</strong> o que você espera que aconteça com a média e o desvio padrão quando uma cauda se alonga?</p>
          </div>

          <SharedEditor {...frequencyEditorProps} />
          <div className="distribution-variability-plot" role="region" aria-label="Gráfico de frequências, desvio padrão e quartis da distribuição" tabIndex={0}>
            <svg viewBox="0 0 600 270" role="img" aria-labelledby="distribution-variability-plot-title distribution-variability-plot-desc">
              <title id="distribution-variability-plot-title">Gráfico de frequências com desvio padrão e quartis</title>
              <desc id="distribution-variability-plot-desc">
                As barras mostram as frequências dos valores discretos. A linha
                vertical indica a média ponderada. A barra branca inferior
                representa média mais ou menos um desvio padrão; a barra verde
                superior representa Q1 a Q3, com a mediana marcada em rosa.
              </desc>
              <line x1="40" y1="232" x2="560" y2="232" stroke="#aab6bf" strokeWidth="1.5" />
              {frequencies.map((frequency, index) => {
                const center = frequencyVariabilityXPosition(
                  distributionValues[index],
                  distributionVariabilityDomainMin,
                  distributionVariabilityDomainMax,
                );
                const spacing = 520 / (distributionVariabilityDomainMax - distributionVariabilityDomainMin);
                const barWidth = Math.max(10, Math.min(34, spacing * 0.55));
                const height = (frequency / maximumFrequency) * 92;
                return (
                  <g key={distributionValues[index]}>
                    <rect
                      x={center - barWidth / 2}
                      y={140 - height}
                      width={barWidth}
                      height={height}
                      rx="3"
                      fill="#8ba99a"
                    />
                    <text
                      x={center}
                      y={Math.max(16, 134 - height)}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#53645a"
                    >
                      {frequency}
                    </text>
                    <text
                      x={center}
                      y="252"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#5d6b75"
                    >
                      {distributionValues[index]}
                    </text>
                  </g>
                );
              })}
              {distributionMean !== null && (
                <line
                  x1={frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                  y1="16"
                  x2={frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                  y2="188"
                  stroke="#244e68"
                  strokeWidth="2.5"
                />
              )}
              {distributionMean !== null && distributionStandardDeviation !== null && (
                <>
                  <line
                    x1={frequencyVariabilityXPosition(distributionMean - distributionStandardDeviation, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="184"
                    x2={frequencyVariabilityXPosition(distributionMean + distributionStandardDeviation, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="184"
                    stroke="#244e68"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionMean - distributionStandardDeviation, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="184"
                    x2={frequencyVariabilityXPosition(distributionMean + distributionStandardDeviation, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="184"
                    stroke="#fff"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <text
                    x={
                      frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax) > 470
                        ? frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax) - 10
                        : frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax) + 10
                    }
                    y="174"
                    textAnchor={
                      frequencyVariabilityXPosition(distributionMean, distributionVariabilityDomainMin, distributionVariabilityDomainMax) > 470
                        ? "end"
                        : "start"
                    }
                    fontSize="10"
                    fill="#244e68"
                  >
                    Média ± 1 DP
                  </text>
                </>
              )}
              {distributionQ1 !== null && distributionQ3 !== null && (
                <>
                  <line
                    x1={frequencyVariabilityXPosition(distributionQ1, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="214"
                    x2={frequencyVariabilityXPosition(distributionQ3, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="214"
                    stroke="#2d795b"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionQ1, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="214"
                    x2={frequencyVariabilityXPosition(distributionQ3, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="214"
                    stroke="#fff"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionQ1, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="202"
                    x2={frequencyVariabilityXPosition(distributionQ1, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="226"
                    stroke="#2d795b"
                    strokeWidth="2"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionQ3, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y1="202"
                    x2={frequencyVariabilityXPosition(distributionQ3, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                    y2="226"
                    stroke="#2d795b"
                    strokeWidth="2"
                  />
                  {distributionMedian !== null && (
                    <circle
                      cx={frequencyVariabilityXPosition(distributionMedian, distributionVariabilityDomainMin, distributionVariabilityDomainMax)}
                      cy="214"
                      r="7"
                      fill="#c45b8c"
                      stroke="#fff"
                      strokeWidth="2"
                    >
                      <title>{"Mediana: " + format(distributionMedian)}</title>
                    </circle>
                  )}
                </>
              )}
            </svg>
            <div className="legend">
              <span><i className="bar-key" /> Frequência</span>
              <span><i className="line mean-line" /> Média ponderada</span>
              <span><i className="sd-range-key" /> Média ± 1 DP</span>
              <span><i className="iqr-range-key" /> Q1 a Q3</span>
              <span><i className="median-key" /> Mediana</span>
                </div>
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
            </div>

          <div className="distribution-variability-results" aria-live="polite">
            <div className="distribution-variability-metric">
              <span>Total de observações</span>
              <strong>{totalFrequency}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Soma dos quadrados dos desvios</span>
              <strong>{distributionSquaredDeviationSum === null ? "—" : format(distributionSquaredDeviationSum)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Média ponderada</span>
              <strong>{distributionMean === null ? "—" : format(distributionMean)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Desvio padrão</span>
              <strong>{distributionStandardDeviation === null ? "—" : format(distributionStandardDeviation)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Primeiro quartil (Q1)</span>
              <strong>{distributionQ1 === null ? "—" : format(distributionQ1)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Mediana</span>
              <strong>{distributionMedian === null ? "—" : format(distributionMedian)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Terceiro quartil (Q3)</span>
              <strong>{distributionQ3 === null ? "—" : format(distributionQ3)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Intervalo interquartil</span>
              <strong>{distributionIQR === null ? "—" : format(distributionIQR)}</strong>
            </div>
            <div className="distribution-variability-metric">
              <span>Variância (divisor n)</span>
              <strong>{distributionVariance === null ? "—" : format(distributionVariance)}</strong>
            </div>
          </div>

          <p className="distribution-variability-interpretation">
            {distributionVariabilityInterpretation}
          </p>

          {totalFrequency < 4 && (
            <p className="distribution-variability-feedback">
              São necessárias pelo menos quatro observações para calcular os
              quartis por posição. Aumente as frequências no controle desta atividade.
            </p>
          )}
          <p className="formula">
            Variância = Σ[fᵢ(xᵢ − x̄)²] / n. Desvio padrão = √Variância.
            Os quartis são localizados pelas frequências acumuladas nas posições
            ⌈n/4⌉ e ⌈3n/4⌉ (arredondadas para cima, contando a partir de 1).
          </p>
          <p className="distribution-variability-note">
            O Programa 6 original usa um histograma de estaturas fictícias. Esta
            adaptação reutiliza a distribuição discreta simulada da etapa 3.
            Como a descrição do Programa 6 não especifica o algoritmo dos
            quartis, esta implementação estende a regra de posição do Programa 5
            usando frequências acumuladas. Essa escolha metodológica está
            explicitada e pode ser revista se houver informação adicional da
            fonte original.
          </p>
        </section>

        <section className="boxplot" aria-labelledby="boxplot-title">
          <p className="eyebrow">Etapa 7 · Diagrama de caixa (boxplot)</p>
          <h3 id="boxplot-title">
            Como um diagrama de caixa resume a distribuição e destaca valores atípicos?
          </h3>
          <p className="boxplot-intro">
            O boxplot reúne mediana, quartis, limites dos bigodes e valores
            atípicos em uma única representação. Altere as frequências abaixo
            e observe como o diagrama se reorganiza.
          </p>
          <div className="learning-cue">
            <p><strong>Objetivo:</strong> interpretar a caixa, a mediana, os bigodes e as observações fora das cercas.</p>
            <p><strong>Previsão:</strong> em que situação você espera que um ponto seja desenhado além de um dos bigodes?</p>
          </div>

          <SharedEditor {...frequencyEditorProps} />
          <div className="boxplot-plot" role="region" aria-label="Diagrama de caixa associado ao gráfico de frequências" tabIndex={0}>
            <svg viewBox="0 0 600 280" role="img" aria-labelledby="boxplot-plot-title boxplot-plot-desc">
              <title id="boxplot-plot-title">Diagrama de caixa associado ao gráfico de frequências</title>
              <desc id="boxplot-plot-desc">
                A caixa se estende de Q1 a Q3, com a mediana indicada por uma
                linha rosa. Os bigodes alcançam os valores observados mais
                extremos dentro das cercas de Tukey. Círculos fora dos bigodes
                indicam observações atípicas. O gráfico de frequências aparece abaixo.
              </desc>
              <text x="40" y="22" fontSize="12" fontWeight="700" fill="#244357">
                Diagrama de caixa
              </text>
              {distributionBoxplot !== null && (
                <>
                  <line
                    x1={frequencyVariabilityXPosition(distributionBoxplot.lowerWhisker, 1, 9)}
                    y1="66"
                    x2={frequencyVariabilityXPosition(distributionBoxplot.upperWhisker, 1, 9)}
                    y2="66"
                    stroke="#47745f"
                    strokeWidth="2.5"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionBoxplot.lowerWhisker, 1, 9)}
                    y1="54"
                    x2={frequencyVariabilityXPosition(distributionBoxplot.lowerWhisker, 1, 9)}
                    y2="78"
                    stroke="#47745f"
                    strokeWidth="2.5"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionBoxplot.upperWhisker, 1, 9)}
                    y1="54"
                    x2={frequencyVariabilityXPosition(distributionBoxplot.upperWhisker, 1, 9)}
                    y2="78"
                    stroke="#47745f"
                    strokeWidth="2.5"
                  />
                  <rect
                    x={frequencyVariabilityXPosition(distributionBoxplot.q1, 1, 9)}
                    y="48"
                    width={Math.max(
                      2,
                      frequencyVariabilityXPosition(distributionBoxplot.q3, 1, 9) -
                        frequencyVariabilityXPosition(distributionBoxplot.q1, 1, 9),
                    )}
                    height="36"
                    rx="3"
                    fill="#eaf3ee"
                    stroke="#2d795b"
                    strokeWidth="2"
                  />
                  <line
                    x1={frequencyVariabilityXPosition(distributionBoxplot.median, 1, 9)}
                    y1="48"
                    x2={frequencyVariabilityXPosition(distributionBoxplot.median, 1, 9)}
                    y2="84"
                    stroke="#c45b8c"
                    strokeWidth="3"
                  />
                  {distributionBoxplot.outliers.map((outlier) => (
                    <circle
                      key={outlier.value}
                      cx={frequencyVariabilityXPosition(outlier.value, 1, 9)}
                      cy="66"
                      r="5.5"
                      fill="#b45d35"
                      stroke="#fff"
                      strokeWidth="1.5"
                    >
                      <title>
                        {"Valor atípico " + format(outlier.value) + ": " + outlier.frequency + " observação(ões)"}
                      </title>
                    </circle>
                  ))}
                  <text
                    x={frequencyVariabilityXPosition(distributionBoxplot.q1, 1, 9)}
                    y={
                      distributionBoxplot.q1 === distributionBoxplot.median &&
                      distributionBoxplot.median === distributionBoxplot.q3
                        ? 91
                        : distributionBoxplot.q1 === distributionBoxplot.median
                          ? 94
                          : 103
                    }
                    textAnchor="middle"
                    fontSize="11"
                    fill="#2d795b"
                  >
                    Q1
                  </text>
                  <text
                    x={frequencyVariabilityXPosition(distributionBoxplot.median, 1, 9)}
                    y={
                      distributionBoxplot.q1 === distributionBoxplot.median &&
                      distributionBoxplot.median === distributionBoxplot.q3
                        ? 106
                        : distributionBoxplot.q1 === distributionBoxplot.median ||
                            distributionBoxplot.median === distributionBoxplot.q3
                          ? 112
                          : 103
                    }
                    textAnchor="middle"
                    fontSize="11"
                    fill="#c45b8c"
                  >
                    Mediana
                  </text>
                  <text
                    x={frequencyVariabilityXPosition(distributionBoxplot.q3, 1, 9)}
                    y={
                      distributionBoxplot.q1 === distributionBoxplot.median &&
                      distributionBoxplot.median === distributionBoxplot.q3
                        ? 121
                        : distributionBoxplot.median === distributionBoxplot.q3
                          ? 94
                          : 103
                    }
                    textAnchor="middle"
                    fontSize="11"
                    fill="#2d795b"
                  >
                    Q3
                  </text>
                </>
              )}
              <text x="40" y="132" fontSize="12" fontWeight="700" fill="#244357">
                Gráfico de frequências
              </text>
              {frequencies.map((frequency, index) => {
                const center = frequencyVariabilityXPosition(distributionValues[index], 1, 9);
                const height = (frequency / maximumFrequency) * 72;
                return (
                  <g key={distributionValues[index]}>
                    <rect
                      x={center - 16}
                      y={220 - height}
                      width="32"
                      height={height}
                      rx="3"
                      fill="#8ba99a"
                    />
                    <text
                      x={center}
                      y={Math.max(142, 214 - height)}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#53645a"
                    >
                      {frequency}
                    </text>
                    <text
                      x={center}
                      y="256"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#5d6b75"
                    >
                      {distributionValues[index]}
                    </text>
                  </g>
                );
              })}
              <line x1="40" y1="232" x2="560" y2="232" stroke="#aab6bf" strokeWidth="1.5" />
              {distributionBoxplot === null && (
                <text x="300" y="70" textAnchor="middle" fontSize="12" fill="#784425">
                  São necessárias pelo menos quatro observações para calcular o boxplot.
                </text>
              )}
            </svg>
            <div className="legend">
              <span><i className="bar-key" /> Frequência</span>
              <span><i className="iqr-range-key" /> Caixa: Q1 a Q3</span>
              <span><i className="median-key" /> Mediana</span>
              <span><i className="whisker-key" /> Bigodes</span>
              <span><i className="outlier-key" /> Valores atípicos</span>
                </div>
                <p className="chart-scroll-hint">
                  Em telas estreitas, deslize horizontalmente para explorar o gráfico.
                </p>
            </div>

          <div className="boxplot-results" aria-live="polite">
            <div className="boxplot-metric">
              <span>Primeiro quartil (Q1)</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.q1)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Mediana</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.median)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Terceiro quartil (Q3)</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.q3)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Intervalo interquartil</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.iqr)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Bigode inferior</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.lowerWhisker)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Bigode superior</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.upperWhisker)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Limite inferior (Q1 − 1,5 × IQR)</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.lowerFence)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Limite superior (Q3 + 1,5 × IQR)</span>
              <strong>{distributionBoxplot === null ? "—" : format(distributionBoxplot.upperFence)}</strong>
            </div>
            <div className="boxplot-metric">
              <span>Observações atípicas</span>
              <strong>{distributionBoxplot === null ? "—" : distributionBoxplotOutlierCount}</strong>
              <small>
                {distributionBoxplot === null || distributionBoxplot.outliers.length === 0
                  ? "Nenhuma"
                  : distributionBoxplot.outliers
                      .map((item) => format(item.value) + " (n=" + item.frequency + ")")
                      .join(", ")}
              </small>
            </div>
          </div>

          <p className="boxplot-feedback">
            {boxplotInterpretation}
          </p>
          <p className="formula">
            IQR = Q3 − Q1. Limite inferior = Q1 − 1,5 × IQR. Limite superior =
            Q3 + 1,5 × IQR. Os bigodes terminam no menor e no maior valores
            observados que permanecem dentro desses limites.
          </p>
          <p className="boxplot-note">
            A descrição pública do Programa 7 apresenta caixa, mediana,
            quartis, limites e valores atípicos, mas não especifica a regra
            numérica dos limites. Esta implementação adota explicitamente a
            regra de Tukey (1,5 × intervalo interquartil) e os quartis por
            posição acumulada usados na Etapa 6. É uma decisão de implementação,
            não uma regra atribuída ao material original.
          </p>
        </section>

                <section className="research-transfer" aria-labelledby="research-transfer-title">
          <p className="eyebrow">Síntese · Transferência para a pesquisa</p>
          <h3 id="research-transfer-title">Como levar essas medidas para um conjunto de dados científico?</h3>
          <p className="research-transfer-intro">
            As atividades usam dados simulados para isolar conceitos. Em uma
            pesquisa real, a escolha e a interpretação das medidas dependem
            também da variável, da unidade, do desenho amostral e da pergunta
            científica.
          </p>
          <ol>
            <li>
              <strong>Caracterize os dados.</strong> Registre variável, unidade,
              tamanho da amostra, escala e contexto de coleta antes de resumir
              os resultados.
            </li>
            <li>
              <strong>Examine a distribuição.</strong> Use gráficos e medidas
              complementares; considere média e desvio padrão junto de mediana
              e intervalo interquartil quando a assimetria ou valores extremos
              puderem alterar a descrição.
            </li>
            <li>
              <strong>Investigue valores atípicos.</strong> O boxplot sinaliza
              observações que merecem atenção, mas não identifica
              automaticamente erros nem justifica sua exclusão.
            </li>
            <li>
              <strong>Preserve a proveniência.</strong> Antes de corrigir ou
              excluir um valor, verifique o registro original, o método de
              medição e o contexto ecológico que podem explicar a observação.
            </li>
          </ol>
          <p className="research-transfer-note">
            A escolha da medida deve responder à pergunta científica e às
            características dos dados, não apenas à disponibilidade de uma
            fórmula ou de um gráfico.
          </p>
        </section>

      </section>

      <footer className="footer">
        <p>
          Referência pedagógica: Dr. Thiago F. Rangel, Curso de Estatística para
          Pesquisa Científica, aula Medindo Tendências, Programas 1, 2, 3, 4, 5, 6 e 7.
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
