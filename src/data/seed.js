export const CATEGORIES = {
  Food:          { emoji: '🍜', color: '#ff7a5c' },
  Transport:     { emoji: '🚌', color: '#5fb4ff' },
  Shopping:      { emoji: '🛍️', color: '#c97dff' },
  Health:        { emoji: '💊', color: '#ff5f5f' },
  Utilities:     { emoji: '⚡', color: '#ffc554' },
  Salary:        { emoji: '💼', color: '#3dffa0' },
  Freelance:     { emoji: '💻', color: '#3dffa0' },
  Rent:          { emoji: '🏠', color: '#ff9e5c' },
  Entertainment: { emoji: '🎬', color: '#5fc4ff' },
  Investment:    { emoji: '📈', color: '#3dffa0' },
}

const id = () => Math.random().toString(36).slice(2, 9)

export const SEED_TRANSACTIONS = [
  // January
  { id: id(), date: '2024-01-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 85000, type: 'income' },
  { id: id(), date: '2024-01-07', desc: 'Zomato Order',         category: 'Food',         amount: 650,   type: 'expense' },
  { id: id(), date: '2024-01-09', desc: 'Electricity Bill',     category: 'Utilities',    amount: 1800,  type: 'expense' },
  { id: id(), date: '2024-01-12', desc: 'Uber Rides',           category: 'Transport',    amount: 1200,  type: 'expense' },
  { id: id(), date: '2024-01-15', desc: 'Amazon Shopping',      category: 'Shopping',     amount: 4200,  type: 'expense' },
  { id: id(), date: '2024-01-18', desc: 'Freelance Project',    category: 'Freelance',    amount: 22000, type: 'income' },
  { id: id(), date: '2024-01-20', desc: 'Gym Membership',       category: 'Health',       amount: 2500,  type: 'expense' },
  { id: id(), date: '2024-01-22', desc: 'Netflix',              category: 'Entertainment',amount: 649,   type: 'expense' },
  { id: id(), date: '2024-01-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
  // February
  { id: id(), date: '2024-02-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 85000, type: 'income' },
  { id: id(), date: '2024-02-08', desc: 'Swiggy',               category: 'Food',         amount: 900,   type: 'expense' },
  { id: id(), date: '2024-02-10', desc: 'Mobile Recharge',      category: 'Utilities',    amount: 499,   type: 'expense' },
  { id: id(), date: '2024-02-14', desc: 'Movie Tickets',        category: 'Entertainment',amount: 1200,  type: 'expense' },
  { id: id(), date: '2024-02-17', desc: 'Consulting Fee',       category: 'Freelance',    amount: 18000, type: 'income' },
  { id: id(), date: '2024-02-20', desc: 'Metro Card Reload',    category: 'Transport',    amount: 500,   type: 'expense' },
  { id: id(), date: '2024-02-22', desc: 'Pharmacy',             category: 'Health',       amount: 1100,  type: 'expense' },
  { id: id(), date: '2024-02-25', desc: 'Myntra Sale',          category: 'Shopping',     amount: 3200,  type: 'expense' },
  { id: id(), date: '2024-02-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
  // March
  { id: id(), date: '2024-03-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 85000, type: 'income' },
  { id: id(), date: '2024-03-07', desc: 'Blinkit Groceries',    category: 'Food',         amount: 2200,  type: 'expense' },
  { id: id(), date: '2024-03-11', desc: 'SIP Investment',       category: 'Investment',   amount: 10000, type: 'expense' },
  { id: id(), date: '2024-03-13', desc: 'Rapido',               category: 'Transport',    amount: 800,   type: 'expense' },
  { id: id(), date: '2024-03-16', desc: 'Side Gig',             category: 'Freelance',    amount: 15000, type: 'income' },
  { id: id(), date: '2024-03-18', desc: 'Doctor Visit',         category: 'Health',       amount: 600,   type: 'expense' },
  { id: id(), date: '2024-03-20', desc: 'Electricity Bill',     category: 'Utilities',    amount: 1900,  type: 'expense' },
  { id: id(), date: '2024-03-25', desc: 'Flipkart Order',       category: 'Shopping',     amount: 5600,  type: 'expense' },
  { id: id(), date: '2024-03-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
  // April
  { id: id(), date: '2024-04-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 90000, type: 'income' },
  { id: id(), date: '2024-04-08', desc: 'Weekend Dining',       category: 'Food',         amount: 3100,  type: 'expense' },
  { id: id(), date: '2024-04-10', desc: 'Freelance Design',     category: 'Freelance',    amount: 28000, type: 'income' },
  { id: id(), date: '2024-04-14', desc: 'IndiGo Ticket',        category: 'Transport',    amount: 5500,  type: 'expense' },
  { id: id(), date: '2024-04-17', desc: 'Apple Watch',          category: 'Shopping',     amount: 35000, type: 'expense' },
  { id: id(), date: '2024-04-20', desc: 'Internet Bill',        category: 'Utilities',    amount: 999,   type: 'expense' },
  { id: id(), date: '2024-04-22', desc: 'Yoga Classes',         category: 'Health',       amount: 2000,  type: 'expense' },
  { id: id(), date: '2024-04-25', desc: 'Prime Video',          category: 'Entertainment',amount: 299,   type: 'expense' },
  { id: id(), date: '2024-04-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
  // May
  { id: id(), date: '2024-05-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 90000, type: 'income' },
  { id: id(), date: '2024-05-09', desc: 'Zepto Groceries',      category: 'Food',         amount: 1800,  type: 'expense' },
  { id: id(), date: '2024-05-11', desc: 'SIP Investment',       category: 'Investment',   amount: 10000, type: 'expense' },
  { id: id(), date: '2024-05-13', desc: 'Ola Electric',         category: 'Transport',    amount: 600,   type: 'expense' },
  { id: id(), date: '2024-05-17', desc: 'Freelance Analytics',  category: 'Freelance',    amount: 20000, type: 'income' },
  { id: id(), date: '2024-05-19', desc: 'Hospital Bill',        category: 'Health',       amount: 3500,  type: 'expense' },
  { id: id(), date: '2024-05-22', desc: 'Nykaa Order',          category: 'Shopping',     amount: 2100,  type: 'expense' },
  { id: id(), date: '2024-05-26', desc: 'Electricity Bill',     category: 'Utilities',    amount: 2200,  type: 'expense' },
  { id: id(), date: '2024-05-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
  // June
  { id: id(), date: '2024-06-05', desc: 'Monthly Salary',       category: 'Salary',       amount: 90000, type: 'income' },
  { id: id(), date: '2024-06-07', desc: 'Restaurant Dinner',    category: 'Food',         amount: 4200,  type: 'expense' },
  { id: id(), date: '2024-06-10', desc: 'Freelance Content',    category: 'Freelance',    amount: 12000, type: 'income' },
  { id: id(), date: '2024-06-13', desc: 'Uber',                 category: 'Transport',    amount: 1100,  type: 'expense' },
  { id: id(), date: '2024-06-15', desc: 'Book Store',           category: 'Shopping',     amount: 1400,  type: 'expense' },
  { id: id(), date: '2024-06-20', desc: 'Internet + OTT Bundle',category: 'Utilities',    amount: 1499,  type: 'expense' },
  { id: id(), date: '2024-06-23', desc: 'Dentist',              category: 'Health',       amount: 1800,  type: 'expense' },
  { id: id(), date: '2024-06-26', desc: 'Concert Tickets',      category: 'Entertainment',amount: 3500,  type: 'expense' },
  { id: id(), date: '2024-06-28', desc: 'House Rent',           category: 'Rent',         amount: 25000, type: 'expense' },
]

export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
