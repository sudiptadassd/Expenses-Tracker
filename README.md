# Expense Tracker

A modern, mobile-first Expense Tracker web application built with Next.js, React, and Tailwind CSS.

## Features

- 💰 **Capital Management**: Track multiple money sources (Cash, Bank, UPI, Card, etc.)
- 📈 **Income Tracking**: Record income with source, date, and capital
- 📉 **Expense Tracking**: Record expenses with categories, date, and capital
- 📊 **Dashboard**: View total balance, income, expenses, and monthly overview
- 📝 **Transaction History**: View all transactions with advanced filtering
- 🔄 **Automatic Calculations**: Real-time balance updates for all capitals
- 📱 **Mobile-First Design**: Optimized for mobile devices
- 💾 **Local Storage**: Data persists in browser localStorage
- 🎨 **Premium UI**: Modern, minimalist, eye-catching design
- 🔔 **Toast Notifications**: Modern notification system (no alerts/confirms)

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3**
- **JavaScript** (No TypeScript)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
 ├── page.js              # Dashboard
 ├── add/
 │    └── page.js         # Add Income/Expense
 ├── transactions/
 │    └── page.js         # Transactions List
 ├── capitals/
 │    └── page.js         # Capital Management
 ├── components/
 │    ├── Navbar.js
 │    ├── SummaryCard.js
 │    ├── CapitalCard.js
 │    ├── TransactionItem.js
 │    ├── Modal.js
 │    ├── Toast.js
 │    └── DeleteConfirmModal.js
 ├── contexts/
 │    └── ToastContext.js
 ├── data/
 │    └── dummyData.js    # Initial dummy data
 ├── utils/
 │    ├── calculations.js # Calculation utilities
 │    └── storage.js      # localStorage utilities
 └── globals.css
```

## Usage

### Adding a Capital

1. Navigate to "Capitals" tab
2. Click "Add Capital"
3. Enter name and opening balance
4. Save

### Adding Income/Expense

1. Navigate to "Add" tab
2. Select Income or Expense tab
3. Fill in the form:
   - Amount (required)
   - Date (required)
   - Source/Category (required)
   - Capital (required)
   - Note (optional)
4. Submit

### Viewing Transactions

1. Navigate to "Transactions" tab
2. Use filters to find specific transactions:
   - Filter by type (Income/Expense)
   - Filter by category
   - Filter by capital
   - Filter by date range
3. Edit or delete transactions as needed

### Dashboard

View your financial overview:
- Total Balance
- Total Income
- Total Expenses
- Today's Expenses
- Monthly Summary
- Capital Balances

## Data Storage

All data is stored in browser localStorage. No backend or API is required.

## Mobile App Conversion

This app is designed mobile-first and can be easily converted to a mobile app using:
- React Native
- Capacitor
- Ionic
- Expo

## License

MIT
