import { TestBed } from '@angular/core/testing';

import { SheetData } from './sheet-data';

describe('SheetData', () => {
  let service: SheetData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SheetData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
