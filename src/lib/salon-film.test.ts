import { describe, expect, it } from "vitest";
import { CONTACT_FILM_LOOP_END, SALON_FILM_LOOP_END, shouldRestartSalonFilm } from "./salon-film";

describe("salon film loop", () => {
  it("loops the edited film after 24 seconds", () => {
    expect(shouldRestartSalonFilm(23.99)).toBe(false);
    expect(shouldRestartSalonFilm(24)).toBe(true);
    expect(shouldRestartSalonFilm(29)).toBe(true);
  });

  it("removes the three seconds between 19 and 22 from the original 27-second film", () => {
    expect(SALON_FILM_LOOP_END).toBe(27 - (22 - 19));
  });

  it("loops the contact film after 19 seconds", () => {
    expect(CONTACT_FILM_LOOP_END).toBe(19);
    expect(shouldRestartSalonFilm(18.9, CONTACT_FILM_LOOP_END)).toBe(false);
    expect(shouldRestartSalonFilm(19, CONTACT_FILM_LOOP_END)).toBe(true);
    expect(shouldRestartSalonFilm(19.04, CONTACT_FILM_LOOP_END)).toBe(true);
  });
});
