import { describe, expect, it } from "vitest";
import { salon, salonOpeningHours } from "./salon";

describe("salon identity", () => {
  it("uses the verified contact number for direct calls", () => {
    expect(salon.phone).toBe("076 788 10 16");
    expect(salon.phoneUrl).toBe("tel:+41767881016");
  });
  it("uses the salon address provided by the owner", () => {
    expect(salon.street).toBe("Via dal Bagen 52");
    expect(salon.city).toBe("St. Moritz");
  });
  it("opens Google Maps directions to the salon rather than an embedded map", () => {
    const url = new URL(salon.mapsUrl);
    expect(url.origin).toBe("https://www.google.com");
    expect(url.pathname).toBe("/maps/dir/");
    expect(url.searchParams.get("api")).toBe("1");
    expect(url.searchParams.get("destination")).toBe("Via dal Bagen 52, St. Moritz, Schweiz");
  });
  it("lists the opening hours taken over from Coiffeur Saleh", () => {
    expect(salonOpeningHours).toHaveLength(7);
    const byDay = Object.fromEntries(salonOpeningHours.map(row => [row.de, row.time]));
    expect(byDay["Montag"]).toBe("09:00 – 19:00");
    expect(byDay["Mittwoch"]).toBe("09:00 – 19:00");
    expect(byDay["Donnerstag"]).toBe("09:00 – 19:00");
    expect(byDay["Freitag"]).toBe("09:00 – 20:00");
    expect(byDay["Samstag"]).toBe("09:00 – 18:00");
    expect(salonOpeningHours.find(row => row.de === "Sonntag")?.closed).toBe(true);
  });
});
