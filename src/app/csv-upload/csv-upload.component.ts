import { Component, output, signal } from '@angular/core';
import { validateCsvFile } from '../utils/file-validation';
import { parseCsvText } from '../utils/csv-parser';
import { SAMPLE_FILES } from '../utils/sample-files';

@Component({
  selector: 'app-csv-upload',
  templateUrl: './csv-upload.component.html',
  styleUrl: './csv-upload.component.scss',
})

export class CsvUploadComponent {
  policyNumbersLoaded = output<string[]>();
  fileName = signal<string | null>(null);
  errorMessage = signal<string | null>(null);
  samples = SAMPLE_FILES;

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    await this.processFile(file);
    input.value = '';
  }

  async onSampleSelected(event: Event): Promise<void> {
    const select = event.target as HTMLSelectElement;
    const path = select.value;
    const sample = this.samples.find(s => s.path === path);
    select.value = '';

    if (!sample) {
      return;
    }

    const response = await fetch(sample.path);
    const blob = await response.blob();
    const file = new File([blob], sample.fileName, { type: blob.type });
    await this.processFile(file);
  }

  private async processFile(file: File): Promise<void> {
    this.fileName.set(file.name);

    const validationError = validateCsvFile(file);
    if (validationError) {
      this.errorMessage.set(validationError);
      return;
    }

    this.errorMessage.set(null);
    const csvText = await file.text();
    this.policyNumbersLoaded.emit(parseCsvText(csvText));
  }
}
