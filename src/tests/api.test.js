/**
 * API Service Tests
 * Test cases for form submission, validation, and error handling
 */

import {
  validateEmail,
  validatePhone,
  getFromStorage,
  setToStorage,
  logError,
} from '../services/api';

describe('Email Validation', () => {
  test('should validate correct email', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  test('should validate email with subdomain', () => {
    expect(validateEmail('user@mail.example.com')).toBe(true);
  });

  test('should reject email without @', () => {
    expect(validateEmail('userexample.com')).toBe(false);
  });

  test('should reject email without domain', () => {
    expect(validateEmail('user@')).toBe(false);
  });

  test('should reject empty email', () => {
    expect(validateEmail('')).toBe(false);
  });

  test('should reject email with spaces', () => {
    expect(validateEmail('user @example.com')).toBe(false);
  });
});

describe('Phone Validation', () => {
  test('should validate phone with +1 format', () => {
    expect(validatePhone('+1234567890')).toBe(true);
  });

  test('should validate phone with parentheses', () => {
    expect(validatePhone('(123) 456-7890')).toBe(true);
  });

  test('should validate phone with dashes', () => {
    expect(validatePhone('123-456-7890')).toBe(true);
  });

  test('should validate international format', () => {
    expect(validatePhone('+91 98765 43210')).toBe(true);
  });

  test('should reject short phone', () => {
    expect(validatePhone('123456')).toBe(false);
  });

  test('should reject empty phone', () => {
    expect(validatePhone('')).toBe(false);
  });

  test('should reject phone with letters', () => {
    expect(validatePhone('123-456-ABCD')).toBe(false);
  });
});

describe('Storage Functions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('should save to storage', () => {
    const data = { name: 'John', email: 'john@example.com' };
    setToStorage('user', data);
    const retrieved = getFromStorage('user');
    expect(retrieved).toEqual(data);
  });

  test('should return default value when key not found', () => {
    const result = getFromStorage('nonexistent', 'default');
    expect(result).toBe('default');
  });

  test('should handle complex objects', () => {
    const data = {
      user: { name: 'John', age: 30 },
      settings: { theme: 'dark' },
    };
    setToStorage('config', data);
    const retrieved = getFromStorage('config');
    expect(retrieved).toEqual(data);
  });

  test('should handle array storage', () => {
    const data = [1, 2, 3, 4, 5];
    setToStorage('numbers', data);
    const retrieved = getFromStorage('numbers');
    expect(retrieved).toEqual(data);
  });
});

describe('Error Logging', () => {
  let consoleSpy;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  test('should log error with message', () => {
    const error = new Error('Test error');
    logError('Something failed', error, 'error');
    expect(consoleSpy).toHaveBeenCalled();
  });

  test('should log warning level', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const error = new Error('Warning');
    logError('Be careful', error, 'warning');
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  test('should handle null error gracefully', () => {
    logError('Unknown error occurred', null, 'error');
    expect(consoleSpy).toHaveBeenCalled();
  });
});

describe('Form Submission Integration', () => {
  test('should validate form data before submission', () => {
    const formData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
    };

    const isValid =
      formData.name.length > 0 &&
      validateEmail(formData.email) &&
      validatePhone(formData.phone);

    expect(isValid).toBe(true);
  });

  test('should reject invalid form data', () => {
    const formData = {
      name: '',
      email: 'invalid-email',
      phone: '123',
    };

    const isValid =
      formData.name.length > 0 &&
      validateEmail(formData.email) &&
      validatePhone(formData.phone);

    expect(isValid).toBe(false);
  });
});
