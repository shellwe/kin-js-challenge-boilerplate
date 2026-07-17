export function parseCsvText(csvText: string): string[] {
  return csvText
    .replace(/\r\n|\r|\n/g, ',')
    .split(',')
    .map(value => value.trim())
    .filter(value => value.length > 0);
}
