import { findPossibleCorrections } from './digit-correction';

describe('findPossibleCorrections', () => {
  it('finds exactly one correction for a number with a single fixable digit', () => {
    // matches the Story 4 spec's own example: 664371495 -> corrected -> 664371485
    const result = findPossibleCorrections('664371495');
    expect(result).toEqual(['664371485']);
  });

  it('returns an empty array when no single swap produces a valid checksum', () => {
    // a number where no possible single-digit swap fixes the checksum
    const result = findPossibleCorrections('222222222');
    expect(result).toEqual([]);
  });

  it('never returns a candidate identical to the original input', () => {
    const result = findPossibleCorrections('457500000');
    expect(result).not.toContain('457500000');
  });

  it('finds both valid corrections for the spec\'s own AMB example', () => {
    const result = findPossibleCorrections('457500000');
    expect(result.length).toBe(2);
    expect(result).toContain('497500000');
    expect(result).toContain('457508000');
  });










  it('TEMP - manual check', () => {
    const tempPolicyNumber = '457500000';
    console.log(`Here are possible solutions to: ${tempPolicyNumber}`);
    console.log(findPossibleCorrections(tempPolicyNumber));
  });

});
