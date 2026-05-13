import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionlistComponent } from './prescriptionlist.component';

describe('PrescriptionlistComponent', () => {
  let component: PrescriptionlistComponent;
  let fixture: ComponentFixture<PrescriptionlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescriptionlistComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescriptionlistComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
