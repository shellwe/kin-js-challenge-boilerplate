import { Component, input } from '@angular/core';

import { PolicyRecord } from '../models/policy-record';

@Component({
  selector: 'app-policy-table',
  imports: [],
  templateUrl: './policy-table.component.html',
  styleUrl: './policy-table.component.scss',
})
export class PolicyTableComponent {
  policyRecords = input<PolicyRecord[]>([]);

}