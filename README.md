# PDM Web v2 - Pro Delivery Manager

A modern React + Vite + Tailwind CSS application for delivery management with a comprehensive dashboard and metro tile-based interface.

## Features

- 🚀 Modern tech stack (React 18, Vite, Tailwind CSS)
- 🔐 JWT token-based authentication
- 📊 Dashboard with real-time statistics
- 🎨 Metro tile interface for quick navigation
- 💾 Session state management with localStorage
- 📱 Responsive design
- 🔌 RESTful API integration

## Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   └── MetroTiles/
│       └── MetroTileComponent.tsx
├── contexts/
│   └── AuthContext.tsx
├── pages/
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── services/
│   └── apiService.ts
├── types/
│   └── index.ts
├── utils/
│   └── sessionStateParser.ts
├── hooks/
├── App.tsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pdm-web-v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your API endpoints:
   ```env
   VITE_PDM_API=http://localhost:3000/api
   VITE_PDM_ADMIN_API=http://localhost:3001/api
   VITE_COMPANY_PORTAL_URL=https://prodeliverymanager.com
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
npm run preview
```

## Authentication Flow

### Login Process

1. User enters Company ID, Email, and Password
2. User can click "Change" button to update Company ID via external portal
3. Credentials sent to `PDM_API/auth/authenticate` endpoint
4. Server returns:
   - **Success (code 101)**: User data, token, and session state
   - **Failure**: Error message with code 2202 (Invalid credentials)

### Session Management

- User data and token stored in localStorage
- Session state decoded and stored for grid configurations
- Token automatically included in all API requests via `Authorization` header
- Logout clears all localStorage data

### Login Response Structure

```typescript
{
  code: 101,
  details: null,
  token: "9002|830a29a2-a1b0-48d5-b11e-e071c02c29be|...",
  companyId: 9002,
  companyName: "Demo",
  emailAddress: "user@example.com",
  firstName: "John",
  lastName: "Doe",
  sessionState: "encoded_grid_settings"
}
```

## Dashboard

The dashboard displays:

### Quick Stats (Top Cards)
- Orders On Hold
- Orders Running Late
- My Tasks Due Today
- Overdue Tasks
- All Tasks Due Today
- All Overdue Tasks

### Metro Tiles

Quick access to 11 main modules:
- Customers
- Communications
- Tracking, Routes & Events
- Orders
- Payment Requests
- Billing
- Tasks
- Administration
- Schedules
- Reports
- Help & Support

Each tile can have sub-links for quick navigation to specific views.

## Building and Adding New Metro Tiles

### Step 1: Create a New Service File

Create a new service file in `src/services/` for your module:

```typescript
// src/services/customersService.ts
import apiService from './apiService';

class CustomersService {
  async getCustomers() {
    return apiService.request('/customers', { method: 'GET' });
  }

  async createCustomer(data: any) {
    return apiService.request('/customers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

export default new CustomersService();
```

### Step 2: Register API Endpoint in `.env`

If your module needs a new endpoint, add it to `.env.local`:

```env
VITE_MY_MODULE_API=http://localhost:3000/api/my-module
```

Access it in your service:
```typescript
const endpoint = import.meta.env.VITE_MY_MODULE_API;
```

### Step 3: Add Metro Tile to Dashboard

Edit `src/pages/DashboardPage.tsx` and add your tile to the `metroTiles` array:

```typescript
{
  id: 'my-module',
  title: 'My Module',
  icon: '🎯',
  description: 'Module description',
  subLinks: [
    { title: 'All Items', path: '/my-module', icon: '📋' },
    { title: 'New Item', path: '/my-module/new', icon: '➕' },
  ],
}
```

### Step 4: Create Module Page (Optional)

Create a new page component in `src/pages/`:

```typescript
// src/pages/MyModulePage.tsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import myModuleService from '../services/myModuleService';

const MyModulePage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) return;
    
    const fetchData = async () => {
      const result = await myModuleService.getItems();
      setData(result);
    };
    
    fetchData();
  }, [isAuthenticated]);

  return (
    <div>
      {/* Your module content */}
    </div>
  );
};

export default MyModulePage;
```

### Step 5: Add Route in `App.tsx`

```typescript
import MyModulePage from './pages/MyModulePage';

<Routes>
  <Route path="/my-module" element={<MyModulePage />} />
  {/* existing routes */}
</Routes>
```

## Session State Parser

The `parseSessionState` utility function decodes complex URL-encoded grid settings from the login response:

```typescript
import { parseSessionState, setSessionStorage, getSessionStorage } from './utils/sessionStateParser';

// Parse session state from login response
const decodedState = parseSessionState(response.sessionState);
setSessionStorage('sessionState', decodedState);

// Retrieve later
const savedState = getSessionStorage('sessionState');
```

### Available Session Storage Utilities

```typescript
// Set/Get individual items
setSessionStorage('key', value);
const value = getSessionStorage('key');

// Manage company ID
setStoredCompanyId(companyId);
const id = getStoredCompanyId();

// Manage auth token
setStoredToken(token);
const token = getStoredToken();

// Manage user info
setStoredUser(userInfo);
const user = getStoredUser();

// Clear all
clearSessionStorage();
```

## API Service

The `apiService` provides methods for all module endpoints. Add new methods as needed:

```typescript
// src/services/apiService.ts
async getMyModulData(): Promise<any> {
  return this.request('/my-module', { method: 'GET' });
}
```

All requests automatically include the authorization token if available.

## Context & Hooks

### useAuth Hook

```typescript
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, token, isAuthenticated, login, logout } = useAuth();
  
  // Use auth state and methods
}
```

## Development

### Environment Setup

The project uses Vite for fast development with HMR (Hot Module Replacement).

### Code Organization

- **Components**: Reusable UI components
- **Pages**: Full page layouts
- **Services**: API and business logic
- **Contexts**: Global state management
- **Hooks**: Custom React hooks
- **Utils**: Helper functions
- **Types**: TypeScript definitions

### Styling

All styling uses **Tailwind CSS** utility classes. See `tailwind.config.js` for customization.

## Troubleshooting

### Blank Login Page
- Ensure `.env.local` is configured correctly
- Check browser console for errors
- Verify API endpoints are accessible

### Authentication Failures
- Check credentials in `.env.local`
- Verify backend API is running
- Check browser network tab for API errors

### Metro Tiles Not Appearing
- Verify tile object has all required properties
- Check sub-links paths are correct
- Ensure routes are registered in `App.tsx`

## Security Considerations

- Tokens stored in localStorage (consider using httpOnly cookies for production)
- All API requests include authentication token
- Session state cleared on logout
- Company ID included in authentication context

## Performance

- Lazy loading ready (can implement React.lazy for pages)
- Optimized bundle with Vite
- Tailwind CSS purges unused styles
- Session data stored locally to reduce API calls

## License

Proprietary - PDM Web v2

## Support

For issues or questions, please contact the development team.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
