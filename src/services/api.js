// API Service for Simple Retail Shop Manager
// Handles all HTTP requests to AppScript and external services

const APP_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbysvk6IBxJxcDnwqzfEMpxOAMc-0JeoqZWK1Ge-5a0_RB-Z0FKgeS2UMqbKeHkw9kQ8/exec';

/**
 * Submit form data to Google Apps Script
 * @param {Object} formData - { name, email, phone }
 * @returns {Promise<Object>} - { success: boolean }
 */
export async function submitFormToAppScript(formData) {
  try {
    const params = new URLSearchParams(formData);
    const url = `${APP_SCRIPT_URL}?${params.toString()}`;

    const response = await fetch(url, {
      method: 'GET',
      mode: 'no-cors',
    });

    // For no-cors requests, we can't read the response body
    // Consider it successful if fetch doesn't throw
    return { success: true };
  } catch (error) {
    console.error('AppScript submission error:', error);
    throw new Error('Failed to submit form. Please check your connection.');
  }
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Validate phone number format
 * @param {string} phone
 * @returns {boolean}
 */
export function validatePhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.length >= 10;
}

/**
 * Log error for monitoring
 * @param {string} message
 * @param {Error} error
 * @param {string} severity - 'info', 'warning', 'error'
 */
export function logError(message, error, severity = 'error') {
  const timestamp = new Date().toISOString();
  const logData = {
    timestamp,
    message,
    error: error?.message || String(error),
    severity,
    userAgent: navigator.userAgent,
    url: window.location.href,
  };

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console[severity === 'warning' ? 'warn' : severity](logData);
  }

  // Send to monitoring service (e.g., Sentry, LogRocket)
  if (window.sentryClient) {
    window.sentryClient.captureException(error, { level: severity });
  }
}

/**
 * Get localStorage with fallback
 * @param {string} key
 * @param {*} defaultValue
 * @returns {*}
 */
export function getFromStorage(key, defaultValue = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  } catch {
    return defaultValue;
  }
}

/**
 * Set localStorage with error handling
 * @param {string} key
 * @param {*} value
 */
export function setToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    logError('Storage error', error, 'warning');
  }
}
