import { isValidPolicyNumberFormat } from './policy-number-format';
import { isValidPolicyNumber } from './checksum-validator';
import { findPossibleCorrections } from './digit-correction';

export type PolicyNumberResult = 'valid' | 'corrected' | 'AMB' | 'error';

export interface PolicyNumberClassification {
  result: PolicyNumberResult;
  correctedPolicyNumber?: string;
}

export function classifyPolicyNumber(policyNumber: string): PolicyNumberClassification {
  if (!isValidPolicyNumberFormat(policyNumber)) {
    return { result: 'error' };
  }

  if (isValidPolicyNumber(policyNumber)) {
    return { result: 'valid' };
  }

  const corrections = findPossibleCorrections(policyNumber);

  if (corrections.length === 1) {
    return { result: 'corrected', correctedPolicyNumber: corrections[0] };
  }

  if (corrections.length > 1) {
    return { result: 'AMB' };
  }

  return { result: 'error' };
}
