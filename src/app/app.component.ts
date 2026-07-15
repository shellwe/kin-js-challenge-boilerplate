import { Component, signal, computed } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { CsvUploadComponent } from './csv-upload/csv-upload.component';
import { PolicyTableComponent } from './policy-table/policy-table.component';

import { isValidPolicyNumber } from './utils/checksum-validator';
import { isValidPolicyNumberFormat } from './utils/policy-number-format';

import { PolicyRecord } from './models/policy-record';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [HeaderComponent, CsvUploadComponent, PolicyTableComponent],
})
export class AppComponent {
  policyNumbers = signal<string[]>([]);

  policyRecords = computed<PolicyRecord[]>(() =>
    this.policyNumbers().map(policyNumber => ({
      policyNumber,
      isValid: isValidPolicyNumberFormat(policyNumber) && isValidPolicyNumber(policyNumber),
    }))
  );

  onPolicyNumbersLoaded(policyNumbers: string[]): void {
    this.policyNumbers.set(policyNumbers);
  }
}