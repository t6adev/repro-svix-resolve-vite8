import { Resend } from 'resend';
import { describe, expect, it } from 'vitest';

describe('resend import in workerd', () => {
  it('should be able to import Resend', () => {
    expect(Resend).toBeDefined();
  });
});
