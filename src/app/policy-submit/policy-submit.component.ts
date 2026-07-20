import { Component, input, signal, inject, effect } from '@angular/core';
import { PolicyRecord } from '../models/policy-record';
import { PolicyApiService } from '../services/policy-api.service';

@Component({
  selector: 'app-policy-submit',
  templateUrl: './policy-submit.component.html',
  styleUrl: './policy-submit.component.scss',
})
export class PolicySubmitComponent {
  policyRecords = input<PolicyRecord[]>([]);

  private policyApiService = inject(PolicyApiService);

  resultMessage = signal<string | null>(null);
  isError = signal(false);

  constructor() {
    effect(() => {
      this.policyRecords();
      this.resultMessage.set(null);
      this.isError.set(false);
    });
  }

  onSubmit(): void {
    this.policyApiService.submitPolicyNumbers(this.policyRecords()).subscribe({
      next: response => {
        this.isError.set(false);
        this.resultMessage.set(`Submitted successfully. ID: ${response.id}`);
      },
      error: () => {
        this.isError.set(true);
        this.resultMessage.set('Submission failed. Please try again.');
      },
    });
  }
}