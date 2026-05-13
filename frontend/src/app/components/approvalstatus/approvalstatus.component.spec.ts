import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalstatusComponent } from './approvalstatus.component';

describe('ApprovalstatusComponent', () => {
  let component: ApprovalstatusComponent;
  let fixture: ComponentFixture<ApprovalstatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalstatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovalstatusComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
