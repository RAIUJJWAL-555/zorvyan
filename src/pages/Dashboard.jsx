import React from 'react';
import { motion } from 'framer-motion';
import SummaryCards from '../components/SummaryCards';
import MonthlyLineChart from '../components/Charts/LineChart';
import SpendingPieChart from '../components/Charts/PieChart';

/**
 * Dashboard Page
 * - Shows summary cards (Balance, Income, Expenses)
 * - Monthly balance trend (area chart)
 * - Spending breakdown (donut chart)
 */
const Dashboard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          An overview of your financial activity
        </p>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts - responsive grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3">
          <MonthlyLineChart />
        </div>
        <div className="lg:col-span-2">
          <SpendingPieChart />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
