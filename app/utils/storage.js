/**
 * LocalStorage utilities for data persistence
 */

const STORAGE_KEYS = {
  CAPITALS: 'expense_tracker_capitals',
  TRANSACTIONS: 'expense_tracker_transactions',
  CATEGORIES: 'expense_tracker_categories',
};

/**
 * Get data from localStorage
 */
export function getStorageData(key) {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return null;
  }
}

/**
 * Save data to localStorage
 */
export function setStorageData(key, data) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error);
  }
}

/**
 * Get capitals from storage
 */
export function getCapitals() {
  return getStorageData(STORAGE_KEYS.CAPITALS) || [];
}

/**
 * Save capitals to storage
 */
export function saveCapitals(capitals) {
  setStorageData(STORAGE_KEYS.CAPITALS, capitals);
}

/**
 * Get transactions from storage
 */
export function getTransactions() {
  return getStorageData(STORAGE_KEYS.TRANSACTIONS) || [];
}

/**
 * Save transactions to storage
 */
export function saveTransactions(transactions) {
  setStorageData(STORAGE_KEYS.TRANSACTIONS, transactions);
}

/**
 * Get categories from storage
 */
export function getCategories() {
  return getStorageData(STORAGE_KEYS.CATEGORIES) || [];
}

/**
 * Save categories to storage
 */
export function saveCategories(categories) {
  setStorageData(STORAGE_KEYS.CATEGORIES, categories);
}

/**
 * Clear all data
 */
export function clearAllData() {
  if (typeof window === 'undefined') return;
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
}
