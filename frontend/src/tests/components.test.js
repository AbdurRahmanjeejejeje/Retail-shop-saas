/**
 * Component Tests
 * Test cases for React components using React Testing Library
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import '@testing-library/jest-dom';

// Mock theme for tests
const mockTheme = createTheme({
  palette: {
    primary: { main: '#006c49' },
    secondary: { main: '#0b1c30' },
  },
});

// Helper function to render with providers
const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ThemeProvider theme={mockTheme}>
        {component}
      </ThemeProvider>
    </BrowserRouter>
  );
};

describe('Navigation Component', () => {
  test('should render navigation with logo', () => {
    const Navigation = require('../components/Navigation').default;
    renderWithProviders(<Navigation user={null} onLogout={() => {}} />);
    expect(screen.getByText('Simple Retail Shop Manager')).toBeInTheDocument();
  });

  test('should show auth button when user not logged in', () => {
    const Navigation = require('../components/Navigation').default;
    renderWithProviders(<Navigation user={null} onLogout={() => {}} />);
    expect(screen.getByText('Start Free Trial')).toBeInTheDocument();
  });

  test('should show user menu when logged in', () => {
    const Navigation = require('../components/Navigation').default;
    const mockUser = { name: 'John Doe', email: 'john@example.com' };
    renderWithProviders(<Navigation user={mockUser} onLogout={() => {}} />);
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  test('should have navigation links', () => {
    const Navigation = require('../components/Navigation').default;
    renderWithProviders(<Navigation user={null} onLogout={() => {}} />);
    expect(screen.getByText('Features')).toBeInTheDocument();
    expect(screen.getByText('Solutions')).toBeInTheDocument();
    expect(screen.getByText('FAQ')).toBeInTheDocument();
    expect(screen.getByText('Testimonials')).toBeInTheDocument();
  });
});

describe('Home Component', () => {
  test('should render hero section', () => {
    const Home = require('../pages/Home').default;
    renderWithProviders(<Home onLogin={() => {}} />);
    expect(screen.getByText(/Run Your Retail Shop/i)).toBeInTheDocument();
  });

  test('should render signup form', () => {
    const Home = require('../pages/Home').default;
    renderWithProviders(<Home onLogin={() => {}} />);
    expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/john@example.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/\+1 \(555\) 000-0000/i)).toBeInTheDocument();
  });

  test('should have submit button', () => {
    const Home = require('../pages/Home').default;
    renderWithProviders(<Home onLogin={() => {}} />);
    expect(screen.getByText('Get My Shop System')).toBeInTheDocument();
  });

  test('should validate form input', async () => {
    const Home = require('../pages/Home').default;
    renderWithProviders(<Home onLogin={() => {}} />);

    const nameInput = screen.getByPlaceholderText('John Doe');
    const emailInput = screen.getByPlaceholderText(/john@example.com/i);
    const phoneInput = screen.getByPlaceholderText(/\+1 \(555\) 000-0000/i);

    fireEvent.change(nameInput, { target: { value: 'Test User' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(phoneInput, { target: { value: '+1234567890' } });

    expect(nameInput).toHaveValue('Test User');
    expect(emailInput).toHaveValue('test@example.com');
    expect(phoneInput).toHaveValue('+1234567890');
  });
});

describe('Features Component', () => {
  test('should render feature cards', () => {
    const Features = require('../pages/Features').default;
    renderWithProviders(<Features />);
    expect(screen.getByText('Sales Tracking')).toBeInTheDocument();
    expect(screen.getByText('Stock Management')).toBeInTheDocument();
    expect(screen.getByText('Credit Tracking')).toBeInTheDocument();
    expect(screen.getByText('Daily Profit Reports')).toBeInTheDocument();
  });

  test('should render feature descriptions', () => {
    const Features = require('../pages/Features').default;
    renderWithProviders(<Features />);
    expect(screen.getByText(/Record every transaction instantly/i)).toBeInTheDocument();
    expect(screen.getByText(/Get low-stock alerts/i)).toBeInTheDocument();
  });
});

describe('FAQ Component', () => {
  test('should render FAQ questions', () => {
    const FAQ = require('../pages/FAQ').default;
    renderWithProviders(<FAQ />);
    expect(screen.getByText('Is it easy to use?')).toBeInTheDocument();
    expect(screen.getByText('Does it work on mobile?')).toBeInTheDocument();
    expect(screen.getByText('How do I track credit customers?')).toBeInTheDocument();
  });

  test('should expand accordion on click', async () => {
    const FAQ = require('../pages/FAQ').default;
    renderWithProviders(<FAQ />);

    const firstQuestion = screen.getByText('Is it easy to use?');
    fireEvent.click(firstQuestion.closest('[role="button"]'));

    await waitFor(() => {
      expect(screen.getByText(/designed for shop owners/i)).toBeInTheDocument();
    });
  });
});

describe('Dashboard Component', () => {
  test('should render dashboard when user is logged in', () => {
    const Dashboard = require('../pages/Dashboard').default;
    const mockUser = { name: 'John Doe', email: 'john@example.com' };
    renderWithProviders(<Dashboard user={mockUser} />);
    expect(screen.getByText(/Welcome back, John/i)).toBeInTheDocument();
  });

  test('should show stat cards', () => {
    const Dashboard = require('../pages/Dashboard').default;
    const mockUser = { name: 'John Doe', email: 'john@example.com' };
    renderWithProviders(<Dashboard user={mockUser} />);
    expect(screen.getByText("Today's Profit")).toBeInTheDocument();
    expect(screen.getByText('Total Sales')).toBeInTheDocument();
    expect(screen.getByText('Stock Items')).toBeInTheDocument();
    expect(screen.getByText('Credit Customers')).toBeInTheDocument();
  });

  test('should show quick action buttons', () => {
    const Dashboard = require('../pages/Dashboard').default;
    const mockUser = { name: 'John Doe', email: 'john@example.com' };
    renderWithProviders(<Dashboard user={mockUser} />);
    expect(screen.getByText('Record Sale')).toBeInTheDocument();
    expect(screen.getByText('Manage Stock')).toBeInTheDocument();
    expect(screen.getByText('Credit Tracking')).toBeInTheDocument();
    expect(screen.getByText('View Reports')).toBeInTheDocument();
  });
});

describe('Settings Component', () => {
  test('should render settings form', () => {
    const Settings = require('../pages/Settings').default;
    const mockUser = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
    };
    renderWithProviders(
      <Settings user={mockUser} onLogout={() => {}} />
    );
    expect(screen.getByText('Account Settings')).toBeInTheDocument();
    expect(screen.getByText('Profile Information')).toBeInTheDocument();
  });

  test('should render notification toggles', () => {
    const Settings = require('../pages/Settings').default;
    const mockUser = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
    };
    renderWithProviders(
      <Settings user={mockUser} onLogout={() => {}} />
    );
    expect(screen.getByText('Notifications')).toBeInTheDocument();
    expect(screen.getByText('Low Stock Alerts')).toBeInTheDocument();
  });

  test('should have logout button', () => {
    const Settings = require('../pages/Settings').default;
    const mockUser = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
    };
    renderWithProviders(
      <Settings user={mockUser} onLogout={() => {}} />
    );
    expect(screen.getByText('Logout')).toBeInTheDocument();
  });
});

describe('Testimonials Component', () => {
  test('should render testimonial cards', () => {
    const Testimonials = require('../pages/Testimonials').default;
    renderWithProviders(<Testimonials />);
    expect(screen.getByText('Sarah Mitchell')).toBeInTheDocument();
    expect(screen.getByText('David Chen')).toBeInTheDocument();
    expect(screen.getByText('Samuel Okafor')).toBeInTheDocument();
    expect(screen.getByText('Priya Sharma')).toBeInTheDocument();
  });

  test('should display testimonial quotes', () => {
    const Testimonials = require('../pages/Testimonials').default;
    renderWithProviders(<Testimonials />);
    expect(screen.getByText(/I used to spend 2 hours/i)).toBeInTheDocument();
    expect(screen.getByText(/The credit tracking feature/i)).toBeInTheDocument();
  });
});

describe('Solutions Component', () => {
  test('should render shop type cards', () => {
    const Solutions = require('../pages/Solutions').default;
    renderWithProviders(<Solutions />);
    expect(screen.getByText('Grocery Shops')).toBeInTheDocument();
    expect(screen.getByText('Mobile Shops')).toBeInTheDocument();
    expect(screen.getByText('Clothing Stores')).toBeInTheDocument();
    expect(screen.getByText('Stationery Shops')).toBeInTheDocument();
    expect(screen.getByText('Local Stores')).toBeInTheDocument();
  });
});
