import { TestBed } from '@angular/core/testing';
import { PolicyTableComponent } from './policy-table.component';

describe('PolicyTableComponent', () => {
  it('renders no table when there are no policy numbers', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('table')).toBeNull();
  });

  it('renders one row per policy number', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.componentRef.setInput('policyNumbers', ['457500000', '664371495', '333333333']);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('tbody tr').length).toBe(3);
  });

  it('displays the policy number text in each row', () => {
    const fixture = TestBed.createComponent(PolicyTableComponent);
    fixture.componentRef.setInput('policyNumbers', ['457500000']);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('457500000');
  });
});
