import { isValidPolicyNumberFormat } from './policy-number-format';

describe('isValidPolicyNumberFormat', () => {
  it('accepts a 9-digit numeric string', () => {
    expect(isValidPolicyNumberFormat('457500000')).toBeTrue();
  });

  it('rejects a string shorter than 9 digits', () => {
    expect(isValidPolicyNumberFormat('4575000')).toBeFalse();
  });

  it('rejects a string longer than 9 digits', () => {
    expect(isValidPolicyNumberFormat('4575000001')).toBeFalse();
  });

  it('rejects a string containing letters', () => {
    expect(isValidPolicyNumberFormat('33fss3333')).toBeFalse();
  });
});
