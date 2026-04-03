import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import MonthlyComparisonBarChart from '../components/Charts/BarChart';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  CalendarCheck2,
  ShoppingBag,
} from 'lucide-react';

/**
 * Insights Page
 * Derives and displays key financial insights from transaction data:
 * - Highest spending category
 * - Month with highest expenses
 * - Month with highest income
 * - Total savings
 * - Monthly comparison bar chart (Income vs Expenses)
 */
const Insights = () => {
  const { transactions } = useAppContext();

  // Calculate all insights
  const insights = useMemo(() => {
    // --- Total savings ---
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalSavings = totalIncome - totalExpenses;

    // --- Highest spending category ---
    const categorySpend = {};
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        categorySpend[t.category] = (categorySpend[t.category] || 0) + t.amount;
      });
    const highestCategory = Object.entries(categorySpend).sort(
      (a, b) => b[1] - a[1]
    )[0] || ['N/A', 0];

    // --- Monthly aggregates ---
    const monthly = {};
    transactions.forEach((t) => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (!monthly[key]) monthly[key] = { income: 0, expenses: 0 };
      if (t.type === 'income') {
        monthly[key].income += t.amount;
      } else {
        monthly[key].expenses += t.amount;
      }
    });

    // Month with highest expenses
    const monthHighestExpense = Object.entries(monthly).sort(
      (a, b) => b[1].expenses - a[1].expenses
    )[0] || ['N/A', { expenses: 0 }];

    // Month with highest income
    const monthHighestIncome = Object.entries(monthly).sort(
      (a, b) => b[1].income - a[1].income
    )[0] || ['N/A', { income: 0 }];

    // Friendly month labels
    const formatMonth = (key) => {
      if (key === 'N/A') return 'N/A';
      return new Date(key + '-01').toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      });
    };

    return {
      totalSavings,
      highestCategory: { name: highestCategory[0], amount: highestCategory[1] },
      monthHighestExpense: {
        name: formatMonth(monthHighestExpense[0]),
        amount: monthHighestExpense[1].expenses,
      },
      monthHighestIncome: {
        name: formatMonth(monthHighestIncome[0]),
        amount: monthHighestIncome[1].income,
      },
    };
  }, [transactions]);

  // Insight cards configuration
  const insightCards = [
    {
      title: 'Total Savings',
      value: `$${insights.totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: 'Income − Expenses',
      icon: <PiggyBank size={24} />,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
    },
    {
      title: 'Highest Spending Category',
      value: insights.highestCategory.name,
      subtitle: `$${insights.highestCategory.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: <ShoppingBag size={24} />,
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
    },
    {
      title: 'Top Expense Month',
      value: insights.monthHighestExpense.name,
      subtitle: `$${insights.monthHighestExpense.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: <TrendingDown size={24} />,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
    },
    {
      title: 'Top Income Month',
      value: insights.monthHighestIncome.name,
      subtitle: `$${insights.monthHighestIncome.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      icon: <TrendingUp size={24} />,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Insights</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Key takeaways from your financial data
        </p>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {insightCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            className="glass-panel p-5 hover:shadow-lg transition-shadow duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg ${card.bg} ${card.color}`}>
                {card.icon}
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.title}
              </p>
            </div>
            <h3 className="text-xl font-bold truncate">{card.value}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {card.subtitle}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bar Chart */}
      <MonthlyComparisonBarChart />
    </motion.div>
  );
};

export default Insights;
