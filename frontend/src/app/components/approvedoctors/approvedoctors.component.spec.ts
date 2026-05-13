import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovedoctorsComponent } from './approvedoctors.component';

describe('ApprovedoctorsComponent', () => {
  let component: ApprovedoctorsComponent;
  let fixture: ComponentFixture<ApprovedoctorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovedoctorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovedoctorsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
