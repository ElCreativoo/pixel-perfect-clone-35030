import { describe, expect, it } from "vitest";
import { salon } from "./salon";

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
});
