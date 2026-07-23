export type PolicyNumberResult = 'valid' | 'corrected' | 'AMB' | 'error';

export interface PolicyRecord {
  policyNumber: string;
  result: PolicyNumberResult;
  correctedPolicyNumber?: string;
}
