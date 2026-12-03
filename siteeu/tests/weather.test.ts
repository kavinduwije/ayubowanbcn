import test from "node:test";
import assert from "node:assert/strict";
import { parseWeather, weatherDescription } from "../lib/weather.ts";

const now = Date.parse("2026-10-18T15:45:00Z");
const valid = { temperatureC: 17.2, condition: "rain", forecastAt: "2026-10-18T15:00:00Z", updatedAt: "2026-10-18T13:17:00Z", fetchedAt: "2026-10-18T15:40:00Z", stale: false };

test("weather accepts current Celsius estimates, including zero and negative temperatures", () => {
  assert.deepEqual(parseWeather(valid, now), valid);
  assert.equal(parseWeather({ ...valid, temperatureC: 0 }, now)?.temperatureC, 0);
  assert.equal(parseWeather({ ...valid, temperatureC: -2.1, stale: true }, now)?.stale, true);
});
test("weather rejects malformed, expired, implausible and excessively future readings", () => {
  for (const value of [null, {}, { ...valid, temperatureC: "17" }, { ...valid, temperatureC: NaN }, { ...valid, temperatureC: 100 }, { ...valid, updatedAt: "yesterday" }, { ...valid, forecastAt: "2026-10-18T12:00:00Z" }, { ...valid, forecastAt: "2026-10-18T18:00:00Z" }, { ...valid, updatedAt: "2026-10-16T00:00:00Z" }, { ...valid, condition: "<script>" }]) assert.equal(parseWeather(value, now), null);
});
test("weather labels handle bilingual compound symbols and unknown conditions", () => {
  assert.equal(weatherDescription("heavyrainandthunder", "en"), "Thunderstorms");
  assert.equal(weatherDescription("lightrainshowers_day", "es"), "Lluvia");
  assert.equal(weatherDescription("partlycloudy_night", "en"), "Partly cloudy");
  assert.equal(weatherDescription("unknown", "es"), "Estimación del tiempo");
});
