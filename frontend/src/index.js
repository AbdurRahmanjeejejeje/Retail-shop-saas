import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Optional: Google Analytics
if (process.env.REACT_APP_GOOGLE_ANALYTICS_ID) {
  // Initialize GA4
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', process.env.REACT_APP_GOOGLE_ANALYTICS_ID);

  // Load GA script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${process.env.REACT_APP_GOOGLE_ANALYTICS_ID}`;
  document.head.appendChild(script);
}

// Optional: Sentry Error Tracking
if (process.env.REACT_APP_SENTRY_DSN && process.env.NODE_ENV === 'production') {
  import('@sentry/react').then(Sentry => {
    Sentry.init({
      dsn: process.env.REACT_APP_SENTRY_DSN,
      environment: process.env.NODE_ENV,
      tracesSampleRate: 1.0,
      debug: false,
      integrations: [
        new Sentry.Replay({
          maskAllText: true,
          blockAllMedia: true,
        }),
      ],
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
    });
  });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Service Worker Registration for PWA support
if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
  navigator.serviceWorker.register('/service-worker.js').then(registration => {
    console.log('Service Worker registered:', registration);
  }).catch(error => {
    console.error('Service Worker registration failed:', error);
  });
}

// Log app start
console.log(`
🚀 Simple Retail Shop Manager v1.0.0
Environment: ${process.env.NODE_ENV}
Built at: ${new Date().toLocaleString()}
`);
