function validateValues(values: readonly number[]): void {
  if (values.length === 0) {
    throw new RangeError("A lista de observações não pode estar vazia.");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new TypeError("Todas as observações devem ser números finitos.");
  }
}

function validateFrequencyDistribution(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  if (values.length === 0 || values.length !== frequencies.length) {
    throw new RangeError("Valores e frequências devem ter o mesmo tamanho não vazio.");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new TypeError("Todos os valores devem ser números finitos.");
  }
  if (frequencies.some((frequency) => !Number.isInteger(frequency) || frequency < 0)) {
    throw new RangeError("As frequências devem ser números inteiros não negativos.");
  }

  const total = frequencies.reduce((sum, frequency) => sum + frequency, 0);
  if (total === 0) {
    throw new RangeError("A distribuição precisa conter pelo menos uma observação.");
  }
  return total;
}

export function arithmeticMean(values: readonly number[]): number {
  validateValues(values);
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function median(values: readonly number[]): number {
  validateValues(values);
  const ordered = [...values].sort((a, b) => a - b);
  const middle = Math.floor(ordered.length / 2);

  if (ordered.length % 2 === 0) {
    return (ordered[middle - 1] + ordered[middle]) / 2;
  }

  return ordered[middle];
}

export function weightedMean(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  const total = validateFrequencyDistribution(values, frequencies);
  const weightedTotal = values.reduce(
    (sum, value, index) => sum + value * frequencies[index],
    0,
  );
  return weightedTotal / total;
}

/**
 * Soma ponderada dos quadrados dos desvios em relação à média ponderada.
 */
export function weightedSumSquaredDeviations(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  validateFrequencyDistribution(values, frequencies);
  const mean = weightedMean(values, frequencies);
  return values.reduce(
    (sum, value, index) => sum + frequencies[index] * (value - mean) ** 2,
    0,
  );
}

/**
 * Variância descritiva de uma distribuição de frequências, com divisor n.
 */
export function weightedVariance(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  const total = validateFrequencyDistribution(values, frequencies);
  return weightedSumSquaredDeviations(values, frequencies) / total;
}

/**
 * Desvio padrão ponderado correspondente à variância com divisor n.
 */
export function weightedStandardDeviation(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  return Math.sqrt(weightedVariance(values, frequencies));
}

/**
 * Resumo de boxplot ponderado.
 * Adota cercas de Tukey (1,5 × IQR) como decisão explícita desta implementação.
 */
export function weightedBoxplotSummary(
  values: readonly number[],
  frequencies: readonly number[],
): {
  q1: number;
  median: number;
  q3: number;
  iqr: number;
  lowerFence: number;
  upperFence: number;
  lowerWhisker: number;
  upperWhisker: number;
  outliers: { value: number; frequency: number }[];
} {
  const total = validateFrequencyDistribution(values, frequencies);
  if (total < 4) {
    throw new RangeError("São necessárias pelo menos quatro observações para calcular o boxplot.");
  }

  const { q1, q3 } = weightedQuartilesByNearestRank(values, frequencies);
  const medianValue = weightedMedian(values, frequencies);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const observed = values
    .map((value, index) => ({ value, frequency: frequencies[index] }))
    .filter((item) => item.frequency > 0)
    .sort((a, b) => a.value - b.value);

  const lowerWhisker =
    observed.find((item) => item.value >= lowerFence)?.value ?? observed[0].value;
  const upperWhisker =
    [...observed].reverse().find((item) => item.value <= upperFence)?.value ??
    observed[observed.length - 1].value;
  const outliers = observed.filter(
    (item) => item.value < lowerFence || item.value > upperFence,
  );

  return {
    q1,
    median: medianValue,
    q3,
    iqr,
    lowerFence,
    upperFence,
    lowerWhisker,
    upperWhisker,
    outliers,
  };
}

/**
 * Quartis por posição mais próxima em uma distribuição de frequências.
 * As posições são localizadas pela frequência acumulada.
 */
export function weightedQuartilesByNearestRank(
  values: readonly number[],
  frequencies: readonly number[],
): { q1: number; q3: number } {
  const total = validateFrequencyDistribution(values, frequencies);
  if (total < 4) {
    throw new RangeError("São necessárias pelo menos quatro observações para calcular os quartis.");
  }

  const ordered = values
    .map((value, index) => ({ value, frequency: frequencies[index] }))
    .sort((a, b) => a.value - b.value);

  function valueAtRank(rank: number): number {
    let cumulativeFrequency = 0;
    for (const item of ordered) {
      cumulativeFrequency += item.frequency;
      if (rank <= cumulativeFrequency) return item.value;
    }
    throw new RangeError("Não foi possível localizar a posição do quartil.");
  }

  return {
    q1: valueAtRank(Math.ceil(total / 4)),
    q3: valueAtRank(Math.ceil((3 * total) / 4)),
  };
}

export function weightedMedian(
  values: readonly number[],
  frequencies: readonly number[],
): number {
  const total = validateFrequencyDistribution(values, frequencies);
  const ordered = values
    .map((value, index) => ({ value, frequency: frequencies[index] }))
    .sort((a, b) => a.value - b.value);

  function valueAtRank(rank: number): number {
    let cumulativeFrequency = 0;
    for (const item of ordered) {
      cumulativeFrequency += item.frequency;
      if (rank < cumulativeFrequency) return item.value;
    }
    throw new RangeError("Não foi possível localizar a posição da mediana.");
  }

  const lowerRank = Math.floor((total - 1) / 2);
  const upperRank = Math.floor(total / 2);
  return (valueAtRank(lowerRank) + valueAtRank(upperRank)) / 2;
}

/**
 * Quartis pelo método de posição mais próxima (nearest rank).
 * Para n = 15: Q1 é a 4ª menor e Q3 a 4ª maior observação.
 */
export function quartilesByNearestRank(
  values: readonly number[],
): { q1: number; q3: number } {
  validateValues(values);
  if (values.length < 4) {
    throw new RangeError("São necessárias pelo menos quatro observações para calcular os quartis.");
  }

  const ordered = [...values].sort((a, b) => a - b);
  const lowerRank = Math.ceil(ordered.length / 4);
  const upperRank = Math.ceil((3 * ordered.length) / 4);

  return {
    q1: ordered[lowerRank - 1],
    q3: ordered[upperRank - 1],
  };
}

/**
 * Soma dos quadrados dos desvios em relação à média aritmética.
 */
export function sumSquaredDeviations(values: readonly number[]): number {
  validateValues(values);
  const mean = arithmeticMean(values);
  return values.reduce((sum, value) => sum + (value - mean) ** 2, 0);
}

/**
 * Variância descritiva com divisor n, conforme a convenção do Programa 4.
 */
export function variance(values: readonly number[]): number {
  return sumSquaredDeviations(values) / values.length;
}

/**
 * Desvio padrão correspondente à variância calculada com divisor n.
 */
export function standardDeviation(values: readonly number[]): number {
  return Math.sqrt(variance(values));
}

export function sumOfSignedDeviations(
  values: readonly number[],
  reference: number,
): number {
  validateValues(values);
  if (!Number.isFinite(reference)) {
    throw new TypeError("O valor de referência deve ser finito.");
  }
  return values.reduce((sum, value) => sum + value - reference, 0);
}
