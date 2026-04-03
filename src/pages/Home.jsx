import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Wallet,
  PiggyBank,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Reusable animation variants                                        */
/* ------------------------------------------------------------------ */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const features = [
  {
    icon: <LayoutDashboard size={24} />,
    title: 'Dashboard Overview',
    description:
      "Get a complete overview of your balance, income, and expenses with beautiful charts and real-time summaries.",
    to: '/dashboard',
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    icon: <ArrowLeftRight size={24} />,
    title: 'Transaction Manager',
    description:
      'Add, edit, filter, and search through all your transactions with an intuitive, role-aware interface.',
    to: '/transactions',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Smart Insights',
    description:
      'Uncover spending patterns, category breakdowns, and monthly trends with AI-powered financial insights.',
    to: '/insights',
    gradient: 'from-amber-500 to-orange-500',
  },
];

const stats = [
  { label: 'Active Users', value: '2.4K+', icon: <Zap size={18} /> },
  { label: 'Transactions Tracked', value: '58K+', icon: <BarChart3 size={18} /> },
  { label: 'Savings Unlocked', value: '$1.2M', icon: <PiggyBank size={18} /> },
  { label: 'Uptime', value: '99.9%', icon: <Shield size={18} /> },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
const Home = () => {
  return (
    <div className="relative -mt-8 -mx-4 px-4 overflow-hidden">
      {/* ─── Animated Background Blobs ─── */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-indigo-500/20 dark:bg-indigo-500/10 blur-[120px] animate-pulse" />
        <div className="absolute top-1/3 -right-48 w-[600px] h-[600px] rounded-full bg-purple-500/20 dark:bg-purple-500/10 blur-[120px] animate-pulse [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-pink-500/15 dark:bg-pink-500/8 blur-[100px] animate-pulse [animation-delay:4s]" />
      </div>

      {/* ================================================================= */}
      {/*  HERO SECTION                                                     */}
      {/* ================================================================= */}
      <section className="relative flex flex-col items-center text-center pt-16 pb-20 lg:pt-24 lg:pb-28">
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <TrendingUp size={14} />
            Your finances, simplified
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight max-w-3xl"
        >
          Take Control of Your{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
            Financial Future
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
        >
          Zoryan helps you track expenses, visualize spending habits, and gain actionable insights —
          all in one beautifully crafted dashboard.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/dashboard"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5"
          >
            Go to Dashboard
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            to="/transactions"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Wallet size={18} />
            View Transactions
          </Link>
        </motion.div>

        {/* Floating mockup card */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          custom={4}
          className="mt-14 w-full max-w-2xl"
        >
          <div className="glass-panel p-6 sm:p-8 relative overflow-hidden">
            {/* Decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  label: 'Balance',
                  value: '$24,563',
                  change: '+12.5%',
                  positive: true,
                  icon: <Wallet size={20} />,
                },
                {
                  label: 'Income',
                  value: '$8,420',
                  change: '+8.2%',
                  positive: true,
                  icon: <TrendingUp size={20} />,
                },
                {
                  label: 'Expenses',
                  value: '$3,180',
                  change: '-3.1%',
                  positive: false,
                  icon: <BarChart3 size={20} />,
                },
              ].map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.15, duration: 0.5 }}
                  className="flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
                    {card.icon}
                    <span>{card.label}</span>
                  </div>
                  <span className="text-lg sm:text-2xl font-bold">{card.value}</span>
                  <span
                    className={`text-xs font-semibold ${
                      card.positive
                        ? 'text-emerald-500'
                        : 'text-rose-500'
                    }`}
                  >
                    {card.change}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Mini sparkline bars */}
            <div className="mt-6 flex items-end gap-1 h-16 justify-center">
              {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 1.0 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
                  className="w-3 sm:w-4 rounded-t-sm bg-gradient-to-t from-indigo-500 to-purple-500 opacity-80"
                />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================= */}
      {/*  STATS TICKER                                                     */}
      {/* ================================================================= */}
      <section className="py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              custom={i}
              className="glass-panel p-5 flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                {stat.icon}
              </div>
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/*  FEATURES SECTION                                                 */}
      {/* ================================================================= */}
      <section className="py-14">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            Everything You Need,{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Nothing You Don't
            </span>
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Zoryan brings powerful financial tools together in a clean, intuitive interface.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
            >
              <Link
                to={feature.to}
                className="group block glass-panel p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>

                {/* Text */}
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                  Explore
                  <ArrowRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/*  BOTTOM CTA                                                       */}
      {/* ================================================================= */}
      <section className="py-14 mb-4">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-10 sm:p-14 text-center text-white"
        >
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-white/10 blur-2xl" />

          <h2 className="relative text-2xl sm:text-3xl font-bold mb-3">
            Ready to Master Your Money?
          </h2>
          <p className="relative text-white/80 max-w-md mx-auto mb-8">
            Dive into your personalized dashboard and start making smarter financial decisions today.
          </p>
          <Link
            to="/dashboard"
            className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-indigo-700 font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
