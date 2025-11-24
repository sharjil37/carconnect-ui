import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveRentals } from './active-rentals.component';

describe('ActiveRentals', () => {
  let component: ActiveRentals;
  let fixture: ComponentFixture<ActiveRentals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveRentals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActiveRentals);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
