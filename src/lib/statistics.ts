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
