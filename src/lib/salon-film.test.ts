import { describe, expect, it } from "vitest";
import { SALON_FILM_LOOP_END, shouldRestartSalonFilm } from "./salon-film";

describe("salon film loop", () => {
  it("plays both films as one 57-second video before looping", () => {
    expect(SALON_FILM_LOOP_END).toBeGreaterThan(57);
    expect(shouldRestartSalonFilm(57)).toBe(false);
    expect(shouldRestartSalonFilm(SALON_FILM_LOOP_END)).toBe(true);
  });

  it("restarts at an explicitly passed loop end", () => {
    expect(shouldRestartSalonFilm(18.9, 19)).toBe(false);
    expect(shouldRestartSalonFilm(19, 19)).toBe(true);
  });
});
