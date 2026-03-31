import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LogGuard } from './log.guard';

describe('LogGuard', () => {
  let guard: LogGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule] // needed because your guard injects Router
    });
    guard = TestBed.inject(LogGuard); // ✅ get instance
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('canActivate should return true', () => {
    expect(guard.canActivate()).toBe(true);
  });
});