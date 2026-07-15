export const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateCsvFile(file: File): string | null {
  if (!file.name.toLowerCase().endsWith('.csv')) {
    return 'File must be a .csv file.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'File must be 2MB or smaller.';
  }
  return null;
}
