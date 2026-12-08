// Runtime validation coverage for: credential form validation.
import test from 'node:test';
import assert from 'node:assert/strict';
import loginSchema, { registerSchema } from './loginSchema.js';

test('login accepts a valid email and password', () => {
  const result = loginSchema.safeParse({
    email: 'alex@example.com',
    password: 'secure-pass-123',
  });

  assert.equal(result.success, true);
});

test('login rejects an invalid email and a short password', () => {
  const result = loginSchema.safeParse({
    email: 'not-an-email',
    password: 'short',
  });

  assert.equal(result.success, false);
  assert.deepEqual(Object.keys(result.error.flatten().fieldErrors).sort(), [
    'email',
    'password',
  ]);
});

test('registration trims the name and enforces the supported password length', () => {
  const result = registerSchema.safeParse({
    name: '  Alex Morgan  ',
    email: 'alex@example.com',
    password: 'secure-pass-123',
  });

  assert.equal(result.success, true);
  assert.equal(result.data.name, 'Alex Morgan');
  assert.equal(
    registerSchema.safeParse({
      name: 'Alex Morgan',
      email: 'alex@example.com',
      password: 'a'.repeat(73),
    }).success,
    false
  );
});
