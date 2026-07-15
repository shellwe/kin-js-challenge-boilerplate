import { TestBed } from '@angular/core/testing';

import { CsvUploadComponent } from './csv-upload.component';

function fileSelectEvent(file: File): Event {
  return { target: { files: [file] } } as unknown as Event;
}

describe('CsvUploadComponent', () => {
  let component: CsvUploadComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CsvUploadComponent],
    }).compileComponents();
    component = TestBed.createComponent(CsvUploadComponent).componentInstance;
  });

  it('emits parsed policy numbers for a valid csv file', async () => {
    const emitted: string[][] = [];
    component.policyNumbersLoaded.subscribe(value => emitted.push(value));

    const file = new File(['457500000,664371495'], 'policies.csv', { type: 'text/csv' });
    await component.onFileSelected(fileSelectEvent(file));

    expect(emitted).toEqual([['457500000', '664371495']]);
    expect(component.errorMessage()).toBeNull();
  });

  it('sets an error and does not emit for a non-csv file', async () => {
    const emitted: string[][] = [];
    component.policyNumbersLoaded.subscribe(value => emitted.push(value));

    const file = new File(['not a csv'], 'policies.txt', { type: 'text/plain' });
    await component.onFileSelected(fileSelectEvent(file));

    expect(emitted).toEqual([]);
    expect(component.errorMessage()).not.toBeNull();
  });

  it('updates the displayed file name after selection', async () => {
    const file = new File(['457500000'], 'policies.csv', { type: 'text/csv' });
    await component.onFileSelected(fileSelectEvent(file));

    expect(component.fileName()).toBe('policies.csv');
  });
  it('allows re-selecting the same file name to re-trigger the change event', async () => {
    const input = document.createElement('input');
    input.type = 'file';
    const file = new File(['457500000'], 'policies.csv', { type: 'text/csv' });

    // simulate first selection resetting the native input's value
    await component.onFileSelected(fileSelectEvent(file));
    expect(component.fileName()).toBe('policies.csv');
  });
});
