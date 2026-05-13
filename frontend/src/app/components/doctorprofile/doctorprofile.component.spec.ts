import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorprofileComponent } from './doctorprofile.component';

describe('DoctorprofileComponent', () => {
  let component: DoctorprofileComponent;
  let fixture: ComponentFixture<DoctorprofileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorprofileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorprofileComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
