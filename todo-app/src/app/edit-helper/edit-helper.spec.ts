import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditHelper } from './edit-helper';

describe('EditHelper', () => {
  let component: EditHelper;
  let fixture: ComponentFixture<EditHelper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditHelper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditHelper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
