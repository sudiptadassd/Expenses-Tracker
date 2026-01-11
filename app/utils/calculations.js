/**
 * Calculate total income from transactions
 */
export function calculateTotalIncome(transactions) {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
}

/**
 * Calculate total expenses from transactions
 */
export function calculateTotalExpenses(transactions) {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
}

/**
 * Calculate overall balance
 */
export function calculateBalance(transactions, capitals) {
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const openingBalances = capitals.reduce((sum, c) => sum + parseFloat(c.openingBalance || 0), 0);
  return openingBalances + totalIncome - totalExpenses;
}

/**
 * Calculate capital balance
 */
export function calculateCapitalBalance(capitalId, transactions, openingBalance) {
  const capitalTransactions = transactions.filter(t => t.capitalId === capitalId);
  const income = capitalTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  const expenses = capitalTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  return parseFloat(openingBalance || 0) + income - expenses;
}

/**
 * Get monthly summary
 */
export function getMonthlySummary(transactions, year, month) {
  const monthTransactions = transactions.filter(t => {
    const tDate = new Date(t.date);
    return tDate.getFullYear() === year && tDate.getMonth() === month;
  });

  const income = monthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
  
  const expenses = monthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  return {
    income,
    expenses,
    balance: income - expenses,
    count: monthTransactions.length
  };
}

/**
 * Get today's transactions
 */
export function getTodayTransactions(transactions) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return transactions.filter(t => {
    const tDate = new Date(t.date);
    tDate.setHours(0, 0, 0, 0);
    return tDate.getTime() === today.getTime();
  });
}

/**
 * Format currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format date
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}

/**
 * Get date string in YYYY-MM-DD format
 */
export function getDateString(date) {
  if (!date) return '';
  const d = date instanceof Date ? date : new Date(date);
  return d.toISOString().split('T')[0];
}
