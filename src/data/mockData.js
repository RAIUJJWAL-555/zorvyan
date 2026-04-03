import { subDays, format } from 'date-fns';

const today = new Date();

export const mockTransactions = [
  { id: '1', date: format(subDays(today, 2), 'yyyy-MM-dd'), description: 'Grocery Market', category: 'Food', type: 'expense', amount: 85.50 },
  { id: '2', date: format(subDays(today, 5), 'yyyy-MM-dd'), description: 'Uber Ride', category: 'Transport', type: 'expense', amount: 15.00 },
  { id: '3', date: format(subDays(today, 10), 'yyyy-MM-dd'), description: 'Monthly Salary', category: 'Salary', type: 'income', amount: 4500.00 },
  { id: '4', date: format(subDays(today, 12), 'yyyy-MM-dd'), description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 14.99 },
  { id: '5', date: format(subDays(today, 15), 'yyyy-MM-dd'), description: 'Spotify', category: 'Entertainment', type: 'expense', amount: 9.99 },
  { id: '6', date: format(subDays(today, 18), 'yyyy-MM-dd'), description: 'Gym Membership', category: 'Health', type: 'expense', amount: 50.00 },
  { id: '7', date: format(subDays(today, 20), 'yyyy-MM-dd'), description: 'Freelance UX Design', category: 'Freelance', type: 'income', amount: 1200.00 },
  { id: '8', date: format(subDays(today, 25), 'yyyy-MM-dd'), description: 'Electric Bill', category: 'Utilities', type: 'expense', amount: 65.20 },
  { id: '9', date: format(subDays(today, 30), 'yyyy-MM-dd'), description: 'Internet Bill', category: 'Utilities', type: 'expense', amount: 45.00 },
  { id: '10', date: format(subDays(today, 35), 'yyyy-MM-dd'), description: 'Restaurant Dinner', category: 'Food', type: 'expense', amount: 110.00 },
  { id: '11', date: format(subDays(today, 40), 'yyyy-MM-dd'), description: 'Nike Shoes', category: 'Shopping', type: 'expense', amount: 130.00 },
  { id: '12', date: format(subDays(today, 45), 'yyyy-MM-dd'), description: 'Previous Salary', category: 'Salary', type: 'income', amount: 4500.00 },
  { id: '13', date: format(subDays(today, 50), 'yyyy-MM-dd'), description: 'Dental Checkup', category: 'Health', type: 'expense', amount: 150.00 },
  { id: '14', date: format(subDays(today, 60), 'yyyy-MM-dd'), description: 'Metro Card', category: 'Transport', type: 'expense', amount: 40.00 },
  { id: '15', date: format(subDays(today, 65), 'yyyy-MM-dd'), description: 'Coffee Shop', category: 'Food', type: 'expense', amount: 5.50 },
  { id: '16', date: format(subDays(today, 70), 'yyyy-MM-dd'), description: 'Amazon Order', category: 'Shopping', type: 'expense', amount: 89.90 },
  { id: '17', date: format(subDays(today, 75), 'yyyy-MM-dd'), description: 'Two months ago Salary', category: 'Salary', type: 'income', amount: 4500.00 },
  { id: '18', date: format(subDays(today, 80), 'yyyy-MM-dd'), description: 'Car Repair', category: 'Transport', type: 'expense', amount: 420.00 },
  { id: '19', date: format(subDays(today, 90), 'yyyy-MM-dd'), description: 'Consulting Work', category: 'Freelance', type: 'income', amount: 800.00 },
  { id: '20', date: format(subDays(today, 100), 'yyyy-MM-dd'), description: 'Birthday Gift', category: 'Shopping', type: 'expense', amount: 50.00 },
  { id: '21', date: format(subDays(today, 110), 'yyyy-MM-dd'), description: 'Movie Tickets', category: 'Entertainment', type: 'expense', amount: 35.00 }
];

export const categories = [
  'Food', 'Transport', 'Shopping', 'Salary', 'Freelance', 'Utilities', 'Entertainment', 'Health', 'Other'
];