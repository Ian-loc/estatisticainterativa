import { describe, expect, it } from "vitest";
import {
  arithmeticMean,
  median,
  quartilesByNearestRank,
  sumOfSignedDeviations,
  sumSquaredDeviations,
  standardDeviation,
  variance,
  weightedBoxplotSummary,
  weightedMean,
  weightedMedian,
  weightedQuartilesByNearestRank,
  weightedStandardDeviation,
  weightedSumSquaredDeviations,
  weightedVariance,
} from "./statistics";

const observations = [6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];
const bins = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const symmetricFrequencies = [1, 3, 6, 10, 14, 10, 6, 3, 1];
const rightSkewedFrequencies = [20, 14, 10, 7, 4, 2, 1, 1, 1];
const leftSkewedFrequencies = [1, 1, 1, 2, 4, 7, 10, 14, 20];

describe("arithmeticMean", () => {
  it("calculates the mean of the demonstration values", () => {
    expect(arithmeticMean(observations)).toBe(14);
  });

  it("rejects an empty list", () => {
    expect(() => arithmeticMean([])).toThrow(RangeError);
  });

  it("rejects non-finite values", () => {
    expect(() => arithmeticMean([1, Number.NaN])).toThrow(TypeError);
  });
});

describe("median", () => {
  it("returns the central observation for an odd sample", () => {
    expect(median([9, 1, 5])).toBe(5);
  });

  it("returns the mean of the two central observations for an even sample", () => {
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it("does not mutate the original observations", () => {
    const values = [9, 1, 5];
    median(values);
    expect(values).toEqual([9, 1, 5]);
  });

  it("rejects an empty list", () => {
    expect(() => median([])).toThrow(RangeError);
  });

  it("rejects non-finite values", () => {
    expect(() => median([1, Number.POSITIVE_INFINITY])).toThrow(TypeError);
  });

  it("is less affected than the mean by a single distant observation in this example", () => {
    const withExtremeValue = [...observations];
    withExtremeValue[14] = 60;

    expect(arithmeticMean(withExtremeValue)).toBeCloseTo(16.5333333333);
    expect(median(withExtremeValue)).toBe(14);
  });
});

describe("weightedMean", () => {
  it("returns the center of a symmetric frequency distribution", () => {
    expect(weightedMean(bins, symmetricFrequencies)).toBe(5);
  });

  it("shifts toward the long right tail", () => {
    expect(weightedMean(bins, rightSkewedFrequencies)).toBeCloseTo(2.7);
  });

  it("shifts toward the long left tail", () => {
    expect(weightedMean(bins, leftSkewedFrequencies)).toBeCloseTo(7.3);
  });

  it("rejects mismatched arrays", () => {
    expect(() => weightedMean([1, 2], [1])).toThrow(RangeError);
  });

  it("rejects negative or fractional frequencies", () => {
    expect(() => weightedMean([1, 2], [1, -1])).toThrow(RangeError);
    expect(() => weightedMean([1, 2], [1, 1.5])).toThrow(RangeError);
  });

  it("rejects a distribution with no observations", () => {
    expect(() => weightedMean([1, 2], [0, 0])).toThrow(RangeError);
  });
});

describe("weightedBoxplotSummary", () => {
  it("returns quartiles, median and whiskers for a symmetric distribution without outliers", () => {
    expect(weightedBoxplotSummary(bins, symmetricFrequencies)).toEqual({
      q1: 4,
      median: 5,
      q3: 6,
      iqr: 2,
      lowerFence: 1,
      upperFence: 9,
      lowerWhisker: 1,
      upperWhisker: 9,
      outliers: [],
    });
  });

  it("identifies the high outlier in a right-skewed distribution", () => {
    expect(weightedBoxplotSummary(bins, rightSkewedFrequencies)).toMatchObject({
      q1: 1,
      median: 2,
      q3: 4,
      lowerWhisker: 1,
      upperWhisker: 8,
      outliers: [{ value: 9, frequency: 1 }],
    });
  });

  it("identifies the low outlier in a left-skewed distribution", () => {
    expect(weightedBoxplotSummary(bins, leftSkewedFrequencies)).toMatchObject({
      q1: 6,
      median: 8,
      q3: 9,
      lowerWhisker: 2,
      upperWhisker: 9,
      outliers: [{ value: 1, frequency: 1 }],
    });
  });

  it("rejects fewer than four observations", () => {
    expect(() => weightedBoxplotSummary([1, 2, 3], [1, 0, 0])).toThrow(RangeError);
  });
});

describe("weighted dispersion and quartiles", () => {
  it("calculates the squared deviations, variance and standard deviation for a symmetric distribution", () => {
    expect(weightedSumSquaredDeviations(bins, symmetricFrequencies)).toBe(154);
    expect(weightedVariance(bins, symmetricFrequencies)).toBeCloseTo(154 / 54);
    expect(weightedStandardDeviation(bins, symmetricFrequencies)).toBeCloseTo(Math.sqrt(154 / 54));
  });

  it("calculates quartiles from cumulative frequencies", () => {
    expect(weightedQuartilesByNearestRank(bins, symmetricFrequencies)).toEqual({ q1: 4, q3: 6 });
  });

  it("shows the right tail in the upper quartile", () => {
    expect(weightedQuartilesByNearestRank(bins, rightSkewedFrequencies)).toEqual({ q1: 1, q3: 4 });
  });

  it("shows the left tail in the lower quartile", () => {
    expect(weightedQuartilesByNearestRank(bins, leftSkewedFrequencies)).toEqual({ q1: 6, q3: 9 });
  });

  it("uses n as the divisor for a right-skewed distribution", () => {
    expect(weightedStandardDeviation(bins, rightSkewedFrequencies)).toBeCloseTo(Math.sqrt(206.6 / 60));
  });

  it("rejects fewer than four observations for quartiles", () => {
    expect(() => weightedQuartilesByNearestRank([1, 2, 3], [1, 0, 0])).toThrow(RangeError);
  });

  it("rejects invalid frequency arrays", () => {
    expect(() => weightedVariance([1, 2], [1, -1])).toThrow(RangeError);
    expect(() => weightedStandardDeviation([1, 2], [0, 0])).toThrow(RangeError);
  });
});

describe("weightedMedian", () => {
  it("returns the median of an odd weighted sample", () => {
    expect(weightedMedian([1, 3], [1, 2])).toBe(3);
  });

  it("averages the two central values of an even weighted sample", () => {
    expect(weightedMedian([1, 3], [2, 2])).toBe(2);
  });

  it("returns the center of a symmetric frequency distribution", () => {
    expect(weightedMedian(bins, symmetricFrequencies)).toBe(5);
  });

  it("is less affected than the mean by the right-skewed frequency pattern", () => {
    expect(weightedMean(bins, rightSkewedFrequencies)).toBeCloseTo(2.7);
    expect(weightedMedian(bins, rightSkewedFrequencies)).toBe(2);
  });

  it("rejects a distribution with no observations", () => {
    expect(() => weightedMedian([1, 2], [0, 0])).toThrow(RangeError);
  });
});

describe("quartilesByNearestRank", () => {
  const fifteenObservations = [6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];

  it("uses the fourth smallest and fourth largest observations for n = 15", () => {
    expect(quartilesByNearestRank(fifteenObservations)).toEqual({ q1: 10, q3: 18 });
  });

  it("keeps the quartiles stable when one extreme observation changes but ranks do not", () => {
    const withExtremeValue = [...fifteenObservations];
    withExtremeValue[14] = 60;
    expect(quartilesByNearestRank(withExtremeValue)).toEqual({ q1: 10, q3: 18 });
  });

  it("does not mutate the original observations", () => {
    const values = [...fifteenObservations].reverse();
    quartilesByNearestRank(values);
    expect(values).toEqual([...fifteenObservations].reverse());
  });

  it("rejects fewer than four observations", () => {
    expect(() => quartilesByNearestRank([1, 2, 3])).toThrow(RangeError);
  });

  it("rejects non-finite values", () => {
    expect(() => quartilesByNearestRank([1, 2, 3, Number.NaN])).toThrow(TypeError);
  });
});

describe("sumSquaredDeviations", () => {
  it("sums squared deviations from the arithmetic mean", () => {
    expect(sumSquaredDeviations([2, 4, 4, 4, 5, 5, 7, 9])).toBe(32);
  });

  it("returns zero when all observations are equal", () => {
    expect(sumSquaredDeviations([5, 5, 5])).toBe(0);
  });

  it("rejects an empty list", () => {
    expect(() => sumSquaredDeviations([])).toThrow(RangeError);
  });

  it("rejects non-finite values", () => {
    expect(() => sumSquaredDeviations([1, Number.POSITIVE_INFINITY])).toThrow(TypeError);
  });
});

describe("variance and standardDeviation", () => {
  it("calculates variance and standard deviation for the reference example", () => {
    const values = [2, 4, 4, 4, 5, 5, 7, 9];
    expect(variance(values)).toBe(4);
    expect(standardDeviation(values)).toBe(2);
  });

  it("uses n as the divisor, matching the lesson's convention", () => {
    expect(variance([1, 2, 3])).toBeCloseTo(2 / 3);
    expect(standardDeviation([1, 2, 3])).toBeCloseTo(Math.sqrt(2 / 3));
  });

  it("returns zero when all observations are equal", () => {
    expect(standardDeviation([8, 8, 8])).toBe(0);
  });

  it("rejects an empty list", () => {
    expect(() => variance([])).toThrow(RangeError);
    expect(() => standardDeviation([])).toThrow(RangeError);
  });
});

describe("sumOfSignedDeviations", () => {
  it("is zero when the reference equals the mean", () => {
    expect(sumOfSignedDeviations(observations, 14)).toBe(0);
  });

  it("is positive when the reference is below the mean", () => {
    expect(sumOfSignedDeviations(observations, 13)).toBe(15);
  });

  it("is negative when the reference is above the mean", () => {
    expect(sumOfSignedDeviations(observations, 15)).toBe(-15);
  });

  it("rejects a non-finite reference", () => {
    expect(() => sumOfSignedDeviations(observations, Number.NaN)).toThrow(TypeError);
  });
});


describe("casos-limite da revisão matemática", () => {
  it("equilibra uma média que não pertence a uma grade de passos de 0,5", () => {
    const values = [...observations.slice(0, -1), 23];
    expect(arithmeticMean(values)).toBeCloseTo(211 / 15, 12);
    expect(sumOfSignedDeviations(values, arithmeticMean(values))).toBeCloseTo(0, 10);
  });
  it("preserva a convenção de teto para posições fracionárias", () => {
    expect(weightedQuartilesByNearestRank([1, 2, 3, 4, 5], [1, 1, 1, 1, 1])).toEqual({ q1: 2, q3: 4 });
  });
  it("identifica valores atípicos mesmo quando IQR é zero por empates", () => {
    expect(weightedBoxplotSummary([1, 5, 9], [1, 8, 1])).toMatchObject({ q1: 5, median: 5, q3: 5, iqr: 0, lowerWhisker: 5, upperWhisker: 5, outliers: [{value: 1, frequency: 1}, {value: 9, frequency: 1}] });
  });
});
