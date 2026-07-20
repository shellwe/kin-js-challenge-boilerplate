import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { PolicySubmitComponent } from './policy-submit.component';

describe('PolicySubmitComponent', () => {
  let component: PolicySubmitComponent;
  let fixture: ComponentFixture<PolicySubmitComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicySubmitComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(PolicySubmitComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('clears a previous result message when policyRecords changes (new upload)', () => {
    fixture.componentRef.setInput('policyRecords', [
      { policyNumber: '457500000', isValid: true },
    ]);
    fixture.detectChanges();

    component.onSubmit();
    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/posts');
    req.flush({ id: 101 });

    expect(component.resultMessage()).not.toBeNull();

    fixture.componentRef.setInput('policyRecords', [
      { policyNumber: '664371495', isValid: false },
    ]);
    fixture.detectChanges();

    expect(component.resultMessage()).toBeNull();
    expect(component.isError()).toBeFalse();
  });
});