import { calculatePolicyNumberChecksum, isValidPolicyNumber } from './checksum-validator';

describe('calculatePolicyNumberChecksum', () => {

  it('Verifies checksum for number', () => {
    const result = calculatePolicyNumberChecksum("123456789");
    expect(result).toBe(165);
    expect(result % 11).toBe(0);
  });
  it('returns a non-zero remainder for an invalid policy number', () => {
    const result = calculatePolicyNumberChecksum("664371495");
    expect(result).toBe(222);
    expect(result % 11).not.toBe(0);
  });

});

describe('isValidPolicyNumber', () => {
  it('returns true for a policy number with a valid checksum', () => {
    expect(isValidPolicyNumber('123456789')).toBeTrue();
  });

  it('returns false for a policy number with an invalid checksum', () => {
    expect(isValidPolicyNumber('664371495')).toBeFalse();
  });
});
