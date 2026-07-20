export function calculatePolicyNumberChecksum(policyNumber: string): number {
  const reversed: string = policyNumber.split("").reverse().join("");
  let calculatedNumber: number = 0
  for (let i = 0; i < reversed.length; i++) {
    const digit: number = Number(reversed[i]);
    const checksumNumber: number = i + 1;
    calculatedNumber += digit * checksumNumber;
  }
  return calculatedNumber;
}

export function isValidPolicyNumber(policyNumber: string): boolean {
  return calculatePolicyNumberChecksum(policyNumber) % 11 === 0;
}
