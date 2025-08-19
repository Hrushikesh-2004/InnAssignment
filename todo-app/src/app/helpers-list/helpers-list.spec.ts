import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpersList } from './helpers-list';

describe('HelpersList', () => {
  let component: HelpersList;
  let fixture: ComponentFixture<HelpersList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelpersList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelpersList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
