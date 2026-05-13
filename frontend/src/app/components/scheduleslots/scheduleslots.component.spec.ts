import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleslotsComponent } from './scheduleslots.component';

describe('ScheduleslotsComponent', () => {
  let component: ScheduleslotsComponent;
  let fixture: ComponentFixture<ScheduleslotsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScheduleslotsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScheduleslotsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
