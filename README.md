# Simple Retail Shop Manager - Micro-SaaS Product

A complete end-to-end Micro-SaaS solution for managing retail shops with sales tracking, inventory management, credit customer tracking, and daily profit reports.

**Built with:** React, Material UI, Google Apps Script, GitHub Actions

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Development](#development)
7. [Testing](#testing)
8. [Deployment](#deployment)
9. [Monitoring & Error Handling](#monitoring--error-handling)
10. [API Documentation](#api-documentation)
11. [Contributing](#contributing)

---

## 🎯 Project Overview

Simple Retail Shop Manager is a Micro-SaaS product designed to help small retail shop owners manage their business operations without complex software or extensive training. The product includes:

- **Frontend:** React + Material UI (responsive, mobile-first design)
- **Backend:** Google Apps Script (serverless, auto-scaling)
- **Database:** Google Sheets (familiar interface)
- **Deployment:** GitHub Actions CI/CD
- **Monitoring:** Error tracking and performance monitoring

**Target Users:** Small shop owners (grocery, clothing, stationery, electronics)

**Revenue Model:** Freemium (free trial → paid subscription)

---

## ✨ Features

### 12.1 MVP Features (Build)
- ✅ User registration and authentication
- ✅ Sales tracking and recording
- ✅ Inventory management with low-stock alerts
- ✅ Credit customer tracking
- ✅ Daily profit reports
- ✅ Cloud data sync via Google Sheets
- ✅ Mobile-responsive UI

### 12.2 Documentation (Auto-generated)
- ✅ Comprehensive README
- ✅ API documentation
- ✅ Component documentation
- ✅ Deployment guides

### 12.3 Testing (Test & Launch)
- ✅ Unit tests for API services
- ✅ Component tests with React Testing Library
- ✅ End-to-end test setup
- ✅ Test coverage reporting

### 12.4 Deployment Automation
- ✅ GitHub Actions CI/CD pipeline
- ✅ Automated testing on PR
- ✅ Auto-deployment to production
- ✅ Build optimization

### 12.5 Monitoring & Error Analysis
- ✅ Error boundary for crash handling
- ✅ Structured error logging
- ✅ Performance monitoring setup
- ✅ User session tracking

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2+** - UI library
- **Material UI (MUI) 5.14+** - Component library
- **React Router 6.14+** - Client-side routing
- **Axios/Fetch API** - HTTP client

### Backend
- **Google Apps Script** - Serverless function
- **Google Sheets API** - Database
- **Google Forms** (optional) - Form handling

### DevOps
- **GitHub Actions** - CI/CD pipeline
- **npm** - Package manager
- **Node.js 16+** - Runtime

### Monitoring
- **Sentry** (optional) - Error tracking
- **LogRocket** (optional) - Session replay
- **Google Analytics** - User analytics

---

## 📁 Project Structure

```
simple-retail-shop-manager/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navigation.jsx          # Header navigation
│   │   └── ErrorBoundary.jsx       # Error handling
│   ├── pages/
│   │   ├── Home.jsx                # Landing page + signup form
│   │   ├── Features.jsx            # Feature showcase
│   │   ├── Solutions.jsx           # Shop type solutions
│   │   ├── FAQ.jsx                 # FAQ section
│   │   ├── Testimonials.jsx        # Customer reviews
│   │   ├── Dashboard.jsx           # User dashboard
│   │   └── Settings.jsx            # Account settings
│   ├── services/
│   │   └── api.js                  # API calls & utilities
│   ├── tests/
│   │   ├── api.test.js             # API tests
│   │   ├── components.test.js      # Component tests
│   │   └── integration.test.js     # E2E tests
│   ├── App.jsx                     # Main app component
│   ├── index.js                    # Entry point
│   └── styles/
│       └── index.css               # Global styles
├── .github/
│   └── workflows/
│       └── deploy.yml              # CI/CD pipeline
├── docs/
│   ├── API.md                      # API documentation
│   ├── DEPLOYMENT.md               # Deployment guide
│   └── TESTING.md                  # Testing guide
├── scripts/
│   └── Code.gs                     # Google Apps Script
├── package.json
├── README.md
└── .env.example
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Git
- GitHub account
- Google account (for Apps Script & Sheets)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/simple-retail-shop-manager.git
cd simple-retail-shop-manager
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. **Deploy Google Apps Script**
- Go to [script.google.com](https://script.google.com)
- Create new project
- Copy code from `scripts/Code.gs`
- Deploy as Web App
- Copy deployment URL to `.env.local`

5. **Start development server**
```bash
npm start
```

The app runs on [http://localhost:3000](http://localhost:3000)

---

## 💻 Development

### Available Scripts

```bash
# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build

# Format code
npm run format

# Lint code
npm run lint

# Analyze bundle size
npm run analyze
```

### Code Standards

- **ESLint:** Code quality
- **Prettier:** Code formatting
- **Husky:** Pre-commit hooks

```bash
# Setup Husky
npx husky install

# Run linter
npm run lint

# Auto-fix issues
npm run lint:fix
```

### Component Development

Each page is a separate file in `src/pages/`:

```jsx
// Example: Creating a new page
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

function NewPage() {
  return (
    <Box sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h2">New Page</Typography>
      </Container>
    </Box>
  );
}

export default NewPage;
```

---

## 🧪 Testing

### Unit Tests

```bash
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

### Test Files

- `src/services/api.test.js` - API service tests
- `src/components/Navigation.test.js` - Component tests
- `src/pages/Home.test.js` - Page tests

### Example Test

```javascript
import { submitFormToAppScript, validateEmail } from '../services/api';

describe('API Service', () => {
  it('should validate email correctly', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
  });

  it('should submit form data', async () => {
    const formData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
    };
    const result = await submitFormToAppScript(formData);
    expect(result.success).toBe(true);
  });
});
```

---

## 🚢 Deployment

### GitHub Actions CI/CD

Automatic deployment on push to `main` branch:

1. **Run tests**
2. **Build application**
3. **Deploy to hosting service**
4. **Run post-deployment checks**

See `.github/workflows/deploy.yml` for configuration.

### Manual Deployment (Vercel/Netlify)

```bash
# Build
npm run build

# Deploy to Vercel
npm i -g vercel
vercel

# Or deploy to Netlify
npm i -g netlify-cli
netlify deploy --prod --dir=build
```

### Environment Variables

```env
REACT_APP_APPSCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
REACT_APP_API_TIMEOUT=10000
REACT_APP_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
```

---

## 📊 Monitoring & Error Handling

### Error Tracking

Errors are automatically caught and logged:

```javascript
import { logError } from './services/api';

try {
  // Your code
} catch (error) {
  logError('Operation failed', error, 'error');
}
```

### Error Logging Levels

- `info` - General information
- `warning` - Warning messages
- `error` - Error messages

### Monitoring Services (Optional)

**Sentry Setup:**

```bash
npm install @sentry/react @sentry/tracing
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

---

## 📡 API Documentation

### AppScript Endpoints

#### Submit Form Data

**Method:** GET/POST
**Endpoint:** `{APP_SCRIPT_URL}`

**Query Parameters:**
```
name=John+Doe&email=john@example.com&phone=+1234567890
```

**Response:**
```json
{
  "success": true,
  "message": "Data saved successfully"
}
```

### Frontend API Service

**File:** `src/services/api.js`

```javascript
// Submit form to AppScript
submitFormToAppScript(formData)

// Validate email
validateEmail(email)

// Validate phone
validatePhone(phone)

// Error logging
logError(message, error, severity)

// Storage helpers
getFromStorage(key, defaultValue)
setToStorage(key, value)
```

---

## 🤝 Contributing

### Branch Naming
```
feature/feature-name
bugfix/bug-name
docs/documentation-update
```

### Commit Messages
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
test: Add tests
```

### Pull Request Process

1. Create feature branch
2. Make changes and commit
3. Push to GitHub
4. Create Pull Request
5. Wait for CI/CD checks
6. Get code review
7. Merge to main

---

## 📈 Performance Metrics

### Key Metrics
- **First Contentful Paint (FCP):** < 1.5s
- **Largest Contentful Paint (LCP):** < 2.5s
- **Cumulative Layout Shift (CLS):** < 0.1
- **Bundle Size:** < 150KB gzipped

### Check Performance

```bash
npm run analyze
```

---

## 📄 License

MIT License - see LICENSE file for details

---

## 📞 Support

- **Documentation:** [docs/](docs/)
- **Issues:** GitHub Issues
- **Email:** support@simpleretail.com
- **WhatsApp:** [Link]

---

## 🎉 Acknowledgments

- Material UI for component library
- Google Apps Script for serverless backend
- React community for amazing tools
- All contributors and users

---

**Last Updated:** 2024  
**Version:** 1.0.0  
**Status:** Production Ready
