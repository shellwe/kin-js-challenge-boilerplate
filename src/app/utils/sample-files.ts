export interface SampleFile {
  label: string;
  path: string;
  fileName: string;
}

export const SAMPLE_FILES: SampleFile[] = [
  { label: 'Valid policy numbers', path: 'assets/samples/sample.csv', fileName: 'sample.csv' },
  { label: 'Incorrect number of digits', path: 'assets/samples/sample-incorrect-number-of-digits.csv', fileName: 'sample-incorrect-number-of-digits.csv' },
  { label: 'Letters in numbers', path: 'assets/samples/sample-letters-in-numbers.csv', fileName: 'sample-letters-in-numbers.csv' },
  { label: 'Multiple lines & extra commas', path: 'assets/samples/sample-spans-multiple-lines-and-commas.csv', fileName: 'sample-spans-multiple-lines-and-commas.csv' },
  { label: 'Wrong file extension (.txt)', path: 'assets/samples/sample-wrong-file-name.txt', fileName: 'sample-wrong-file-name.txt' },
  { label: 'Over 2MB (size validation)', path: 'assets/samples/sample-large-file.csv', fileName: 'sample-large-file.csv' },
  { label: 'Digit-correction sample', path: 'assets/samples/sample-user-story-4.csv', fileName: 'sample-user-story-4.csv' },
];
