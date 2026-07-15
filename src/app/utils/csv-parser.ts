export function parseCsvText(csvText: string): string[] {
  return csvText
    .replace(/\r\n|\r|\n/g, ',')   // normalize any line breaks to commas
    .split(',')
    .map(value => value.trim())
    .filter(value => value.length > 0);  // drop empty entries from trailing commas/newlines
}
