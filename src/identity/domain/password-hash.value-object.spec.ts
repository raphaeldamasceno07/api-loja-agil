import { InvalidPasswordHashError } from './invalid-password-hash.error.js';
import { PasswordHash } from './password-hash.js';

describe('PasswordHash', () => {
  it('should keep the hash produced by the infrastructure', () => {
    const hash = PasswordHash.fromHash('script$c2FsdA==aGFzaA==');

    expect(hash.toString()).toBe('script$c2FsdA==aGFzaA==');
  });

  it.each(['', '  '])('should reject an empty hash (%s)', (value) => {
    expect(() => PasswordHash.fromHash(value)).toThrow(
      InvalidPasswordHashError,
    );
  });

  it('should report the INVALID_PASSWORD_HASH code', () => {
    expect(() => PasswordHash.fromHash('')).toThrow(
      expect.objectContaining({ code: 'INVALID_PASSWORD_HASH' }),
    );
  });
});
