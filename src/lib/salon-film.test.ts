import { describe, expect, it } from "vitest";
import { shouldRestartSalonFilm } from "./salon-film";

describe("salon film loop", () => {
  it("plays the film until 27 seconds and never uses the final two seconds", () => {
    expect(shouldRestartSalonFilm(26.99)).toBe(false);
    expect(shouldRestartSalonFilm(27)).toBe(true);
    expect(shouldRestartSalonFilm(29)).toBe(true);
  });
});
