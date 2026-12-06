import { describe, expect, it } from "vitest";
import { SALON_FILM_LOOP_END, shouldRestartSalonFilm } from "./salon-film";

describe("salon film loop", () => {
  it("plays the combined film in full after removing second 23", () => {
    expect(SALON_FILM_LOOP_END).toBe(57);
    expect(shouldRestartSalonFilm(56.366667)).toBe(false);
    expect(shouldRestartSalonFilm(SALON_FILM_LOOP_END)).toBe(true);
  });

  it("restarts at an explicitly passed loop end", () => {
    expect(shouldRestartSalonFilm(18.9, 19)).toBe(false);
    expect(shouldRestartSalonFilm(19, 19)).toBe(true);
  });
});
