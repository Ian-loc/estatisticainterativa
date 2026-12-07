function validateValues(values: readonly number[]): void {
  if (values.length === 0) {
    throw new RangeError("A lista de observações não pode estar vazia.");
  }
  if (values.some((value) => !Number.isFinite(value))) {
    throw new TypeError("Todas as observações devem ser números finitos.");
  }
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
