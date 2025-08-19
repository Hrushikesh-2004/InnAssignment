import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditHelperCard } from './edit-helper-card';

describe('EditHelperCard', () => {
  let component: EditHelperCard;
  let fixture: ComponentFixture<EditHelperCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditHelperCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditHelperCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
