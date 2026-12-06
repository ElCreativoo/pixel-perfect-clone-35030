import { describe, expect, it } from "vitest";
import { salonPrices } from "./salon-prices";

describe("owner-provided prices in CHF", () => {
  it.each([
    ["hair-beard", 65],
    ["youth", 35],
    ["children", 28],
    ["eyebrows", 27],
    ["haircut", 40],
    ["beard", 25],
    ["wax", 25],
    ["hair-colour", 35],
    ["beard-colour", 20],
    ["wash-brushing", 17],
  ] as const)("%s costs CHF %i", (id, amount) => {
    expect(salonPrices.find(service => service.id === id)?.chf).toBe(amount);
  });

  it("sets the youth age limit to 16", () => {
    const service = salonPrices.find(service => service.id === "youth");
    expect(service && "maxAge" in service ? service.maxAge : null).toBe(16);
  });

  it("sets the children's age limit to 10", () => {
    const service = salonPrices.find(service => service.id === "children");
    expect(service && "maxAge" in service ? service.maxAge : null).toBe(10);
  });
});