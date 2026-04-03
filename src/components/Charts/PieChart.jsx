import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useAppContext } from '../../context/AppContext';

// Color palette for different categories
const COLORS = [
  '#f97316', // Food - orange
  '#3b82f6', // Transport - blue
  '#ec4899', // Shopping - pink
  '#10b981', // Salary - green
  '#14b8a6', // Freelance - teal
  '#f59e0b', // Utilities - amber
  '#8b5cf6', // Entertainment - violet
  '#ef4444', // Health - red
  '#64748b', // Other - slate
];

/**
 * SpendingPieChart - Donut chart showing expense distribution by category
 * Only counts expense-type transactions
 */
const SpendingPieChart = () => {
  const { transactions, theme } = useAppContext();

  // Group expenses by category
  const pieData = useMemo(() => {
    const grouped = {};

    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        if (!grouped[t.category]) {
          grouped[t.category] = 0;
        }
        grouped[t.category] += t.amount;
      });

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const isDark = theme === 'dark';

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="glass-panel p-3 text-sm">
          <p className="font-semibold" style={{ color: data.payload.fill }}>
            {data.name}
          </p>
          <p>${data.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      );
    }
    return null;
  };

  // Custom legend
  const CustomLegend = ({ payload }) => (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5 text-xs">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-600 dark:text-slate-300">{entry.value}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="glass-panel p-6">
      <h3 className="text-base font-semibold mb-4">Spending by Category</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="45%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SpendingPieChart;
