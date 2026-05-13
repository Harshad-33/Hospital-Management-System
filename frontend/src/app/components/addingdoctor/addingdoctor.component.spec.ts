import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddingdoctorComponent } from './addingdoctor.component';

describe('AddingdoctorComponent', () => {
  let component: AddingdoctorComponent;
  let fixture: ComponentFixture<AddingdoctorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddingdoctorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddingdoctorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
