import { TestBed } from '@angular/core/testing';

import { CsvUploadComponent } from './csv-upload.component';
import { SAMPLE_FILES } from '../utils/sample-files';

function fileSelectEvent(file: File): Event {
  return { target: { files: [file] } } as unknown as Event;
}

function sampleSelectEvent(path: string): Event {
  return { target: { value: path } } as unknown as Event;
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

  it('fetches and emits parsed policy numbers when a sample is selected', async () => {
    const emitted: string[][] = [];
    component.policyNumbersLoaded.subscribe(value => emitted.push(value));

    const sample = SAMPLE_FILES[0];
    const blob = new Blob(['457500000,664371495'], { type: 'text/csv' });
    spyOn(window, 'fetch').and.resolveTo(new Response(blob));

    await component.onSampleSelected(sampleSelectEvent(sample.path));

    expect(window.fetch).toHaveBeenCalledWith(sample.path);
    expect(emitted).toEqual([['457500000', '664371495']]);
    expect(component.fileName()).toBe(sample.fileName);
    expect(component.errorMessage()).toBeNull();
  });

  it('does nothing when the sample dropdown is reset to the placeholder', async () => {
    const emitted: string[][] = [];
    component.policyNumbersLoaded.subscribe(value => emitted.push(value));
    spyOn(window, 'fetch');

    await component.onSampleSelected(sampleSelectEvent(''));

    expect(window.fetch).not.toHaveBeenCalled();
    expect(emitted).toEqual([]);
  });
});
