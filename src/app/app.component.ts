import { Component, signal, computed } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { CsvUploadComponent } from './csv-upload/csv-upload.component';
import { PolicyTableComponent } from './policy-table/policy-table.component';
import { PolicySubmitComponent } from './policy-submit/policy-submit.component';

import { PolicyRecord } from './models/policy-record';
import { classifyPolicyNumber } from './utils/policy-classifier';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [HeaderComponent, CsvUploadComponent, PolicyTableComponent, PolicySubmitComponent],
})
export class AppComponent {
  policyNumbers = signal<string[]>([]);

  policyRecords = computed<PolicyRecord[]>(() =>
    this.policyNumbers().map(policyNumber => {
      const classification = classifyPolicyNumber(policyNumber);
      return {
        policyNumber: classification.correctedPolicyNumber ?? policyNumber,
        result: classification.result,
      };
    })
  );

  onPolicyNumbersLoaded(policyNumbers: string[]): void {
    this.policyNumbers.set(policyNumbers);
  }
}
