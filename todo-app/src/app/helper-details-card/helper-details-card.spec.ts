import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelperDetailsCard } from './helper-details-card';

describe('HelperDetailsCard', () => {
  let component: HelperDetailsCard;
  let fixture: ComponentFixture<HelperDetailsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelperDetailsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelperDetailsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
