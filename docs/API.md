# API Documentation

## Simple Retail Shop Manager - Backend API

Complete API reference for the Simple Retail Shop Manager Micro-SaaS platform.

---

## 📡 Base URL

```
https://script.google.com/macros/s/{SCRIPT_ID}/exec
```

Replace `{SCRIPT_ID}` with your deployed Google Apps Script ID.

---

## 🔐 Authentication

Currently using form-based authentication. Users submit their information and are authenticated via Google Sheets data.

### Future: JWT Authentication

```
Authorization: Bearer {JWT_TOKEN}
```

---

## 📝 Endpoints

### 1. Submit Form Data

Submit user registration or form data to Google Sheets.

**Method:** `GET` or `POST`

**Endpoint:** Base URL with query parameters

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `name` | string | Yes | Full name of the user |
| `email` | string | Yes | Email address (valid format) |
| `phone` | string | Yes | Phone number with country code |

**Example Request (GET):**

```bash
curl -X GET \
  "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?name=John+Doe&email=john@example.com&phone=%2B1234567890"
```

**Example Request (POST):**

```javascript
const formData = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1234567890'
};

const url = new URL('https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec');
Object.keys(formData).forEach(key => 
  url.searchParams.append(key, formData[key])
);

fetch(url, {
  method: 'POST',
  mode: 'no-cors'
}).then(response => console.log('Success'));
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Data saved successfully"
}
```

**Error Response:**

```json
{
  "success": false,
  "error": "Missing required fields"
}
```

---

## 🛠️ Frontend API Service

### `submitFormToAppScript(formData)`

Submit form data to Google Apps Script.

**Parameters:**

```javascript
{
  name: string,      // Full name (required)
  email: string,     // Email address (required)
  phone: string      // Phone number (required)
}
```

**Returns:**

```javascript
Promise<{
  success: boolean,
  error?: string
}>
```

**Example Usage:**

```javascript
import { submitFormToAppScript } from './services/api';

const handleSubmit = async (formData) => {
  try {
    const result = await submitFormToAppScript(formData);
    if (result.success) {
      console.log('Form submitted successfully!');
    }
  } catch (error) {
    console.error('Submission failed:', error.message);
  }
};
```

---

### `validateEmail(email)`

Validate email format using regex.

**Parameters:**

```javascript
email: string  // Email to validate
```

**Returns:**

```javascript
boolean  // true if valid, false otherwise
```

**Example Usage:**

```javascript
import { validateEmail } from './services/api';

if (validateEmail('user@example.com')) {
  console.log('Valid email');
}
```

---

### `validatePhone(phone)`

Validate phone number format.

**Parameters:**

```javascript
phone: string  // Phone number to validate
```

**Returns:**

```javascript
boolean  // true if valid, false otherwise
```

**Accepted Formats:**

- `+1234567890`
- `(123) 456-7890`
- `123-456-7890`
- `+91 98765 43210`

**Example Usage:**

```javascript
import { validatePhone } from './services/api';

if (validatePhone('+1234567890')) {
  console.log('Valid phone number');
}
```

---

### `logError(message, error, severity)`

Log errors to console and monitoring service.

**Parameters:**

```javascript
{
  message: string,    // Error description
  error: Error,       // Error object
  severity: string    // 'info' | 'warning' | 'error'
}
```

**Example Usage:**

```javascript
import { logError } from './services/api';

try {
  // Your code
} catch (error) {
  logError('Operation failed', error, 'error');
}
```

---

### `getFromStorage(key, defaultValue)`

Retrieve data from localStorage with fallback.

**Parameters:**

```javascript
{
  key: string,        // Storage key
  defaultValue: any   // Default if not found
}
```

**Returns:**

```javascript
any  // Stored value or default value
```

**Example Usage:**

```javascript
import { getFromStorage } from './services/api';

const user = getFromStorage('user', null);
```

---

### `setToStorage(key, value)`

Save data to localStorage with error handling.

**Parameters:**

```javascript
{
  key: string,   // Storage key
  value: any     // Value to store
}
```

**Example Usage:**

```javascript
import { setToStorage } from './services/api';

setToStorage('user', { name: 'John', email: 'john@example.com' });
```

---

## 📊 Google Sheets Database Schema

### Responses Sheet

Data submitted through the form is stored in the "Responses" sheet with the following columns:

| Column | Type | Description |
|--------|------|-------------|
| Timestamp | DateTime | When the form was submitted |
| Name | String | User's full name |
| Email | String | User's email address |
| Phone | String | User's phone number |

**Auto-create:** The sheet is automatically created on first submission with bold headers.

---

## 🔄 Data Flow

```
User Form (React) 
    ↓
validateEmail() + validatePhone()
    ↓
submitFormToAppScript()
    ↓
Google Apps Script (doGet/doPost)
    ↓
Validate & Process
    ↓
Append to Responses Sheet
    ↓
Return JSON Response {success: true/false}
    ↓
Update UI + Redirect to Dashboard
```

---

## ⚠️ Error Handling

### Common Errors

**Missing Required Fields:**

```json
{
  "success": false,
  "error": "Missing required fields"
}
```

**Network Error:**

```javascript
// Caught in frontend
throw new Error('Failed to submit form. Please check your connection.');
```

**Storage Error:**

```javascript
// Logged but not thrown
logError('Storage error', error, 'warning');
```

---

## 🔐 Security Considerations

1. **CORS:** Using `mode: 'no-cors'` to avoid CORS issues with Google Apps Script
2. **Validation:** Client-side and server-side validation
3. **No Sensitive Data:** Never store passwords or sensitive information
4. **Rate Limiting:** Implement server-side rate limiting for production
5. **HTTPS:** Always use HTTPS in production

---

## 📈 Rate Limiting (Recommended)

Implement rate limiting in Google Apps Script:

```javascript
function doGet(e) {
  const cache = CacheService.getUserCache();
  const ip = e.sourceIp;
  const key = `ip_${ip}`;
  
  const requests = parseInt(cache.get(key) || '0');
  if (requests > 100) {  // 100 requests per minute
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: 'Rate limit exceeded' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  
  cache.put(key, requests + 1, 60);  // 60 seconds
  
  // ... rest of function
}
```

---

## 🧪 Testing Endpoints

### Using cURL

```bash
# Form submission
curl -X GET "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?name=Test&email=test@example.com&phone=%2B1234567890"

# POST request
curl -X POST \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "name=Test&email=test@example.com&phone=%2B1234567890" \
  "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
```

### Using JavaScript

```javascript
// Test API
async function testAPI() {
  const formData = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '+1234567890'
  };

  const params = new URLSearchParams(formData);
  const url = `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?${params}`;

  try {
    const response = await fetch(url, { 
      method: 'GET', 
      mode: 'no-cors' 
    });
    console.log('Success!');
  } catch (error) {
    console.error('Error:', error);
  }
}

testAPI();
```

---

## 📚 Additional Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [REST API Best Practices](https://restfulapi.net/)

---

**Last Updated:** 2024  
**API Version:** 1.0.0  
**Status:** Production Ready
