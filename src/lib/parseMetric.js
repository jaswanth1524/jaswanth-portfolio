export function parseMetric(raw) {
  const match = String(raw).match(/^([^\d.]*)([\d.]+)(.*)$/);

  if (!match) {
    return { prefix: "", number: 0, suffix: raw, decimals: 0 };
  }

  const [, prefix, numberText, suffix] = match;
  const decimals = numberText.includes(".") ? numberText.split(".")[1].length : 0;

  return {
    prefix,
    number: parseFloat(numberText),
    suffix,
    decimals,
  };
}
