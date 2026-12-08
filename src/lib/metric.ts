// Splits a formatted stat ("407", "54%", "26X", "60 Days", "$142K") into the
// pieces needed to count it up and put it back together the same way.
export function parseMetric(value: string) {
  const match = value.match(/^([^\d.]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return { prefix, number: parseFloat(digits), suffix, decimals };
}

export function formatMetric(parts: NonNullable<ReturnType<typeof parseMetric>>, n: number) {
  return `${parts.prefix}${n.toFixed(parts.decimals)}${parts.suffix}`;
}
