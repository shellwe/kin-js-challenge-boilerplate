import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PolicyRecord } from '../models/policy-record';

export interface SubmitPolicyNumbersResponse {
  id: number;
}

@Injectable({
  providedIn: 'root',
})
export class PolicyApiService {
  private http = inject(HttpClient);

  submitPolicyNumbers(policyRecords: PolicyRecord[]): Observable<SubmitPolicyNumbersResponse> {
    return this.http.post<SubmitPolicyNumbersResponse>(
      'https://jsonplaceholder.typicode.com/posts',
      policyRecords
    );
  }
}
