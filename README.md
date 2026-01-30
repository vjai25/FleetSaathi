# FleetSaathi – Smart Cab & Driver Ledger

Manage drivers, rent, expenses & documents – all in one place.

## Features

- 🚗 **Cab Management** - Track cabs with document expiry alerts
- 👤 **Driver Management** - Fixed & temporary drivers with timeline
- 💰 **Payment Tracking** - Day-wise payment with calendar view
- 📊 **Expense Management** - Track expenses with auto-adjustment
- 📱 **Mobile-First** - PWA ready, touch-friendly UI
- 🔔 **Smart Alerts** - Document expiry & rent pending reminders

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Lucide Icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/     # Reusable UI components (Card, Button, Modal, etc.)
├── pages/         # Page components (Home, Drivers, Cabs, Payments, Expenses, More)
├── store/         # State management (AppContext with localStorage)
├── utils/         # Utility functions
└── App.jsx        # Main app component with routing
```

## Color Scheme

The app uses a modern, accessible color palette:

- **Primary (Blue)**: `#2563eb` - Main actions, navigation
- **Secondary (Green)**: `#22c55e` - Success states, positive indicators
- **Danger (Red)**: `#ef4444` - Errors, warnings, expired items
- **Warning (Amber)**: `#f59e0b` - Partial payments, near-expiry alerts
- **Gray Scale**: For text, backgrounds, and neutral elements

## Key Features Implemented

### 🏠 Home Dashboard
- Today's rent summary with expected vs received
- Quick stats (pending amount, active drivers/cabs, alerts)
- Document expiry alerts with color-coded badges
- Quick action buttons

### 👤 Drivers Module
- Add/Edit drivers (Fixed or Temporary)
- Driver timeline with start/end dates
- Cab assignment
- Active/Inactive status management
- Mobile number tracking

### 🚗 Cabs Module
- Cab registration with number
- Document expiry tracking (Insurance, PUC, RC)
- Color-coded expiry status (Expired/Near/Safe)
- Active/Inactive status

### 💰 Payments Module
- Calendar-based payment view
- Day-wise payment tracking
- Status indicators (Paid/Partial/Pending)
- Quick payment entry
- Expected vs Received amount tracking

### 📊 Expenses Module
- Category-based expense tracking
- Owner vs Driver payment tracking
- Auto-adjustment from rent (for driver-paid expenses)
- Expense summary with totals

### ⚙️ More/Settings
- Language toggle (English/Hindi - UI ready)
- Data export functionality
- Clear all data option

## Data Storage

Currently uses **localStorage** for data persistence. All data is stored locally in the browser:
- `fleetsaathi_drivers`
- `fleetsaathi_cabs`
- `fleetsaathi_payments`
- `fleetsaathi_expenses`
- `fleetsaathi_language`

## Mobile-First Design

- Bottom navigation for easy thumb access
- Large touch targets (minimum 44x44px)
- Responsive cards and layouts
- Smooth animations and transitions
- PWA-ready manifest included

## Future Enhancements (Architecture Ready)

- Backend API integration (Node.js + Express + MongoDB)
- WhatsApp alerts integration
- GST & Invoice module
- Multi-owner SaaS support
- Driver login system

