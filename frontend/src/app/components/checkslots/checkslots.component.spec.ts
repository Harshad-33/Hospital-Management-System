import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckslotsComponent } from './checkslots.component';

describe('CheckslotsComponent', () => {
  let component: CheckslotsComponent;
  let fixture: ComponentFixture<CheckslotsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckslotsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckslotsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
