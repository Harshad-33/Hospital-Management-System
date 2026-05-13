import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddprescriptionComponent } from './addprescription.component';

describe('AddprescriptionComponent', () => {
  let component: AddprescriptionComponent;
  let fixture: ComponentFixture<AddprescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddprescriptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddprescriptionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
