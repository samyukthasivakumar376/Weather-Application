
export function convertTemperature(celsius, unit = "C") {
  if (typeof celsius !== "number" || !Number.isFinite(celsius)) {
    return null;
  }

  if (unit === "F") {
    return Math.round((celsius * 9) / 5 + 32);
  }

  return Math.round(celsius);
}
