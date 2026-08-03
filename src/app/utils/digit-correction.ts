import { isValidPolicyNumber } from './checksum-validator';

// Undirected "could be misread as" graph, built from the scanner's known
// digit-confusion pairs: 0<->8, 1<->7, 3<->9, 5<->6, 5<->9, 6<->8, 9<->8
const DIGIT_SWAP_MAP: Record<string, string[]> = {
  '0': ['8'],
  '1': ['7'],
  '3': ['9'],
  '5': ['6', '9'],
  '6': ['5', '8'],
  '7': ['1'],
  '8': ['0', '6', '9'],
  '9': ['3', '5', '8'],
};

/**
 * Tries every single-digit swap (per the known scanner confusion pairs)
 * against an invalid policy number, and returns every resulting candidate
 * that passes the checksum. Zero results means no single swap fixes it.
 * More than one means the correction is ambiguous.
 */
export function findPossibleCorrections(policyNumber: string): string[] {
  const candidates = new Set<string>();

  for (let i = 0; i < policyNumber.length; i++) {
    const originalDigit = policyNumber[i];
    const possibleSwaps = DIGIT_SWAP_MAP[originalDigit] ?? [];

    for (const swapDigit of possibleSwaps) {
      const candidate = policyNumber.slice(0, i) + swapDigit + policyNumber.slice(i + 1);
      if (isValidPolicyNumber(candidate)) {
        candidates.add(candidate);
      }
    }
  }

  return Array.from(candidates);
}
