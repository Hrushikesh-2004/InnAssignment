import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelperIdDialog } from './helper-id-dialog';

describe('HelperIdDialog', () => {
  let component: HelperIdDialog;
  let fixture: ComponentFixture<HelperIdDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelperIdDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelperIdDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
