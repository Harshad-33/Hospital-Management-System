import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookappointmentComponent } from './bookappointment.component';

describe('BookappointmentComponent', () => {
  let component: BookappointmentComponent;
  let fixture: ComponentFixture<BookappointmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookappointmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookappointmentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
