export function isValidPolicyNumberFormat(value: string): boolean {
  return /^\d{9}$/.test(value);
}
