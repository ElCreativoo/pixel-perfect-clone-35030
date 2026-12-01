import { test } from "node:test";
import { strict as assert } from "node:assert";
import { salon } from "./salon";

test("GLANZ uses the salon address provided by the owner", () => {
  assert.equal(salon.street, "Via dal Bagen 52");
  assert.equal(salon.city, "St. Moritz");
  assert.equal(new URL(salon.mapsUrl).searchParams.get("query"), "Via dal Bagen 52, St. Moritz");
});