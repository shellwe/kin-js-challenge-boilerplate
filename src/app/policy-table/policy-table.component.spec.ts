import { TestBed } from '@angular/core/testing';
import { PolicyTableComponent } from './policy-table.component';

describe('PolicyTableComponent', () => {
  it('renders no table when there are no policy records', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('table')).toBeNull();
  });

  it('renders one row per policy record', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.componentRef.setInput('policyRecords', [
      { policyNumber: '457500000', isValid: true },
      { policyNumber: '664371495', isValid: false },
      { policyNumber: '333333333', isValid: true },
    ]);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.policy-table__row').length).toBe(3);
  });

  it('displays the policy number text in each row', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.componentRef.setInput('policyRecords', [
      { policyNumber: '457500000', isValid: true },
    ]);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('457500000');
  });
});
