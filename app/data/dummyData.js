/**
 * Initial dummy data for the expense tracker
 */

import { 
  getCapitals, 
  saveCapitals, 
  getTransactions, 
  saveTransactions, 
  getCategories, 
  saveCategories 
} from '../utils/storage';

export const DEFAULT_CATEGORIES = [
  'Food',
  'Travel',
  'Rent',
  'Shopping',
  'Medical',
  'Business',
];

export const DEFAULT_CAPITALS = [
  {
    id: '1',
    name: 'Cash',
    openingBalance: 5000,
  },
  {
    id: '2',
    name: 'Bank',
    openingBalance: 25000,
  },
  {
    id: '3',
    name: 'UPI',
    openingBalance: 2000,
  },
];

export const DEFAULT_TRANSACTIONS = [
  {
    id: '1',
    type: 'income',
    amount: 50000,
    date: new Date().toISOString().split('T')[0],
    source: 'Salary',
    capitalId: '2',
    note: 'Monthly salary',
  },
  {
    id: '2',
    type: 'expense',
    amount: 1500,
    date: new Date().toISOString().split('T')[0],
    category: 'Food',
    capitalId: '3',
    note: 'Lunch',
  },
  {
    id: '3',
    type: 'expense',
    amount: 8000,
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    category: 'Rent',
    capitalId: '2',
    note: 'Monthly rent',
  },
  {
    id: '4',
    type: 'income',
    amount: 5000,
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    source: 'Business',
    capitalId: '1',
    note: 'Freelance work',
  },
  {
    id: '5',
    type: 'expense',
    amount: 2000,
    date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0],
    category: 'Shopping',
    capitalId: '3',
    note: 'Groceries',
  },
];

/**
 * Initialize data if not exists
 */
export function initializeData() {
  if (typeof window === 'undefined') return;

  // Initialize capitals
  const existingCapitals = getCapitals();
  if (!existingCapitals || existingCapitals.length === 0) {
    saveCapitals(DEFAULT_CAPITALS);
  }

  // Initialize transactions
  const existingTransactions = getTransactions();
  if (!existingTransactions || existingTransactions.length === 0) {
    saveTransactions(DEFAULT_TRANSACTIONS);
  }

  // Initialize categories
  const existingCategories = getCategories();
  if (!existingCategories || existingCategories.length === 0) {
    saveCategories(DEFAULT_CATEGORIES);
  }
}
