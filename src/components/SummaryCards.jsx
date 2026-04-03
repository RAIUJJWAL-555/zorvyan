import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

/**
 * AnimatedCounter - Smoothly animates a number from 0 to a target value
 * Used in summary cards for a premium feel
 */
const AnimatedCounter = ({ target, prefix = '$' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Animate from 0 to target over ~1.2s using requestAnimationFrame
    const duration = 1200;
    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out curve for a smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(startValue + (target - startValue) * eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target]);

  return (
    <span>
      {prefix}
      {count.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  );
};

/**
 * SummaryCards - Shows Total Balance, Total Income, and Total Expenses
 * with animated counters and subtle entrance animations
 */
const SummaryCards = () => {
  const { transactions } = useAppContext();

  // Calculate totals from the transactions array
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  // Card data configuration
  const cards = [
    {
      title: 'Total Balance',
      value: totalBalance,
      icon: <Wallet size={24} />,
      gradient: 'from-indigo-500 to-purple-600',
      bgGlow: 'bg-indigo-500/10',
      iconColor: 'text-indigo-500',
    },
    {
      title: 'Total Income',
      value: totalIncome,
      icon: <TrendingUp size={24} />,
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'bg-emerald-500/10',
      iconColor: 'text-emerald-500',
    },
    {
      title: 'Total Expenses',
      value: totalExpenses,
      icon: <TrendingDown size={24} />,
      gradient: 'from-rose-500 to-pink-600',
      bgGlow: 'bg-rose-500/10',
      iconColor: 'text-rose-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4, ease: 'easeOut' }}
          className="glass-panel p-6 hover:shadow-lg transition-shadow duration-300 group"
        >
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {card.title}
            </p>
            <div className={`p-2 rounded-lg ${card.bgGlow} ${card.iconColor}`}>
              {card.icon}
            </div>
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold tracking-tight">
            <AnimatedCounter target={card.value} />
          </h3>
          {/* Gradient accent bar */}
          <div className={`mt-4 h-1 w-full rounded-full bg-gradient-to-r ${card.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;
