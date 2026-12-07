import { describe, expect, it } from "vitest";
import { arithmeticMean, sumOfSignedDeviations } from "./statistics";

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
