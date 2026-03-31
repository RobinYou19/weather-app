import { LoggingInterceptor } from './logging.interceptor';

describe('LoggingInterceptor', () => {
  it('should create an instance', () => {
    const interceptor = new LoggingInterceptor();
    expect(interceptor).toBeTruthy();
  });
});