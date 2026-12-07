import { describe, expect, it } from "vitest";
import { arithmeticMean, median, sumOfSignedDeviations } from "./statistics";

const observations = [6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];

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
