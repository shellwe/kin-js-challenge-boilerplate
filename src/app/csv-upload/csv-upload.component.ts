import { Component, output, signal } from '@angular/core';
import { validateCsvFile } from '../utils/file-validation';
import { parseCsvText } from '../utils/csv-parser';

@Component({
  selector: 'app-csv-upload',
  templateUrl: './csv-upload.component.html',
  styleUrl: './csv-upload.component.scss',
})

export class CsvUploadComponent {
  policyNumbersLoaded = output<string[]>();
  fileName = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.fileName.set(file.name);

    const validationError = validateCsvFile(file);
    if (validationError) {
      this.errorMessage.set(validationError);
      input.value = '';
      return;
    }

    this.errorMessage.set(null);
    const csvText = await file.text();
    this.policyNumbersLoaded.emit(parseCsvText(csvText));
    input.value = '';
  }
}
