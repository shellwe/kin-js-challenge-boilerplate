import { parseCsvText } from './csv-parser';

describe('parseCsvText', () => {
    const sampleCsv =
        '457500000,664371495,333333333,457508000,555555555,666666666,777777777,861100036,861100036,123456789';

    it('splits a comma-separated line into individual policy numbers', () => {
        const result = parseCsvText(sampleCsv);
        expect(result.length).toBe(10);
        expect(result[0]).toBe('457500000');
    });

    it('returns only 9-digit numeric strings for well-formed input', () => {
        const result = parseCsvText(sampleCsv);
        result.forEach(policyNumber => expect(policyNumber).toMatch(/^\d{9}$/));
    });

    it('does not produce an empty entry from a trailing newline', () => {
        const result = parseCsvText(sampleCsv + '\n');
        expect(result.length).toBe(10);
    });

    it('converts newline-separated values into the same flat array as comma-separated', () => {
        const multiline = '457500000\n664371495\n333333333';
        expect(parseCsvText(multiline)).toEqual(['457500000', '664371495', '333333333']);
    });

    it('trims stray whitespace around each value', () => {
        expect(parseCsvText(' 457500000 , 664371495 ')).toEqual(['457500000', '664371495']);
    });
});
