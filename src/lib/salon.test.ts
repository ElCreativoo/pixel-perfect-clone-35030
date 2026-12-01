import { describe, expect, it } from "vitest";
import { salon } from "./salon";

describe("salon identity", () => {
  it("uses the salon address provided by the owner", () => {
    expect(salon.street).toBe("Via dal Bagen 52");
    expect(salon.city).toBe("St. Moritz");
    expect(new URL(salon.mapsUrl).searchParams.get("query")).toBe("Via dal Bagen 52, St. Moritz");
  });
});
