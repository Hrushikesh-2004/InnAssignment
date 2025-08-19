import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Searchableselect } from './searchableselect';

describe('Searchableselect', () => {
  let component: Searchableselect;
  let fixture: ComponentFixture<Searchableselect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Searchableselect]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Searchableselect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
