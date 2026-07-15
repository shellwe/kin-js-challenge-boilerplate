import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { CsvUploadComponent } from './csv-upload/csv-upload.component';
import { PolicyTableComponent } from './policy-table/policy-table.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    imports: [HeaderComponent, CsvUploadComponent, PolicyTableComponent],
})
export class AppComponent {
  title = 'kin-ocr';

  policyNumbers = signal<string[]>([]);

  onPolicyNumbersLoaded(policyNumbers: string[]): void {
    this.policyNumbers.set(policyNumbers);
  }
}