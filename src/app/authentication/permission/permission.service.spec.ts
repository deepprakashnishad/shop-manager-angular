import { TestBed } from '@angular/core/testing';

import { Permission.ServiceService } from './permission.service.service';

describe('Permission.ServiceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: Permission.ServiceService = TestBed.get(Permission.ServiceService);
    expect(service).toBeTruthy();
  });
});
