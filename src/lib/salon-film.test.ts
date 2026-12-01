import { describe, expect, it } from "vitest";
import { CONTACT_FILM_LOOP_END, SALON_FILM_LOOP_END, shouldRestartSalonFilm } from "./salon-film";

describe("salon film loop", () => {
  it("plays the film until 27 seconds and never uses the final two seconds", () => {
    expect(shouldRestartSalonFilm(26.99)).toBe(false);
    expect(shouldRestartSalonFilm(27)).toBe(true);
    expect(shouldRestartSalonFilm(29)).toBe(true);
  });

  it("keeps the mid-page film at 27 seconds", () => {
    expect(SALON_FILM_LOOP_END).toBe(27);
  });

  it("loops the contact film after 19 seconds", () => {
    expect(CONTACT_FILM_LOOP_END).toBe(19);
    expect(shouldRestartSalonFilm(18.9, CONTACT_FILM_LOOP_END)).toBe(false);
    expect(shouldRestartSalonFilm(19, CONTACT_FILM_LOOP_END)).toBe(true);
    expect(shouldRestartSalonFilm(19.04, CONTACT_FILM_LOOP_END)).toBe(true);
  });
});
