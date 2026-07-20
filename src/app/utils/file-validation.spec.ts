import { validateCsvFile, MAX_FILE_SIZE_BYTES } from './file-validation';

function createFile(name: string, sizeInBytes: number): File {
  const content = new Uint8Array(sizeInBytes);
  return new File([content], name, { type: 'text/csv' });
}

describe('validateCsvFile', () => {

  it('accepts a file under 2MB', () => {
    const file = createFile('policies.csv', MAX_FILE_SIZE_BYTES / 2);
    expect(validateCsvFile(file)).toBeNull();
  });

  it('accepts a file exactly at the 2MB boundary', () => {
    const file = createFile('policies.csv', MAX_FILE_SIZE_BYTES);
    expect(validateCsvFile(file)).toBeNull();
  });

  it('rejects a file over 2MB', () => {
    const file = createFile('policies.csv', MAX_FILE_SIZE_BYTES + 1);
    expect(validateCsvFile(file)).not.toBeNull();
  });

  it('accepts a file that has a .csv extension', () => {
    const file = createFile('policies.csv', 1000);
    expect(validateCsvFile(file)).toBeNull();
  });

  it('rejects a file that does not have a .csv extension', () => {
    const file = createFile('policies.txt', 1000);
    expect(validateCsvFile(file)).not.toBeNull();
  });
});
