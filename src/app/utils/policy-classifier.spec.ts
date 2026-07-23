import { classifyPolicyNumber } from './policy-classifier';

describe('classifyPolicyNumber', () => {
  it('returns "valid" for a policy number with a correct checksum', () => {
    expect(classifyPolicyNumber('457508000')).toEqual({ result: 'valid' });
  });

  it('returns "corrected" with the fixed number when exactly one swap works', () => {
    expect(classifyPolicyNumber('664371495')).toEqual({
      result: 'corrected',
      correctedPolicyNumber: '664371485',
    });
  });

  it('returns "AMB" when more than one swap produces a valid checksum', () => {
    const classification = classifyPolicyNumber('457500000');
    expect(classification.result).toBe('AMB');
    expect(classification.correctedPolicyNumber).toBeUndefined();
  });

  it('returns "error" when no swap can produce a valid checksum', () => {
    expect(classifyPolicyNumber('222222222')).toEqual({ result: 'error' });
  });

  it('returns "error" for a malformed value without attempting correction', () => {
    expect(classifyPolicyNumber('12345g7wq')).toEqual({ result: 'error' });
  });

  it('returns "error" for a value that is not 9 digits long', () => {
    expect(classifyPolicyNumber('4575000')).toEqual({ result: 'error' });
  });
});
