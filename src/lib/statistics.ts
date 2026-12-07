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
