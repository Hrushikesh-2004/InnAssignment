import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { objectIdGuard } from './object-id-guard';

describe('objectIdGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => objectIdGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
