/**
 * =============================================================================
 * DASHBOARD COMPONENT
 * =============================================================================
 * 
 * Main dashboard displaying spending summary, budget usage, and visual charts.
 * Provides a quick overview of financial status at a glance.
 * 
 * Features:
 * - Total spending vs budget card
 * - Category breakdown with progress bars
 * - Pie chart for category distribution
 * - Line/Area chart for spending trend
 * 
 * Design Notes:
 * - Card layout with consistent spacing
 * - Soft shadows for depth
 * - Color-coded categories matching the type definitions
 * - Responsive grid that stacks on mobile
 */

import React, { useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  SpendingSummary,
  CategorySummary,
  EXPENSE_CATEGORIES,
  CATEGORY_COLORS,
  ExpenseCategory,
} from '../types';
import { useExpenses } from '../context/ExpenseContext';
import './Dashboard.css';

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Format currency amount for display
 */
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format date for trend chart axis
 */
const formatTrendDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// ============================================================================
// COMPONENT
// ============================================================================

const Dashboard: React.FC = () => {
  const { expenses, budget } = useExpenses();

  /**
   * Calculate spending summary from expenses
   */
  const summary: SpendingSummary = useMemo(() => {
    // Calculate total spent
    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    
    // Calculate category breakdown
    const categoryTotals: Record<ExpenseCategory, number> = {} as Record<ExpenseCategory, number>;
    EXPENSE_CATEGORIES.forEach(cat => {
      categoryTotals[cat] = 0;
    });
    
    expenses.forEach(exp => {
      categoryTotals[exp.category] += exp.amount;
    });
    
    const categoryBreakdown: CategorySummary[] = EXPENSE_CATEGORIES.map(cat => ({
      category: cat,
      amount: categoryTotals[cat],
      percentage: totalSpent > 0 ? (categoryTotals[cat] / totalSpent) * 100 : 0,
      budget: budget.byCategory[cat],
      budgetUsage: budget.byCategory[cat] > 0 
        ? (categoryTotals[cat] / budget.byCategory[cat]) * 100 
        : 0,
      color: CATEGORY_COLORS[cat],
    })).filter(cat => cat.amount > 0); // Only show categories with spending
    
    // Calculate daily trend (last 14 days)
    const today = new Date();
    const dailyTrend: { date: string; amount: number }[] = [];
    
    for (let i = 13; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayTotal = expenses
        .filter(exp => exp.date === dateStr)
        .reduce((sum, exp) => sum + exp.amount, 0);
      
      dailyTrend.push({
        date: dateStr,
        amount: dayTotal,
      });
    }
    
    return {
      totalSpent,
      totalBudget: budget.total,
      budgetRemaining: budget.total - totalSpent,
      budgetUsagePercent: budget.total > 0 ? (totalSpent / budget.total) * 100 : 0,
      categoryBreakdown,
      dailyTrend,
    };
  }, [expenses, budget]);

  /**
   * Get status color based on budget usage
   */
  const getBudgetStatusColor = (usage: number): string => {
    if (usage >= 100) return '#EF4444'; // Red - over budget
    if (usage >= 80) return '#F59E0B';  // Amber - warning
    return '#10B981'; // Green - healthy
  };

  // Pie chart data
  const pieChartData = summary.categoryBreakdown.map(cat => ({
    name: cat.category,
    value: cat.amount,
    color: cat.color,
  }));

  return (
    <div className="dashboard">
      {/* Summary Cards Row */}
      <div className="summary-cards">
        {/* Total Spent Card */}
        <div className="summary-card">
          <div className="card-header">
            <span className="card-label">Total Spent</span>
            <span className="card-period">This Month</span>
          </div>
          <div className="card-value">{formatCurrency(summary.totalSpent)}</div>
          <div className="budget-bar-container">
            <div
              className="budget-bar"
              style={{
                width: `${Math.min(summary.budgetUsagePercent, 100)}%`,
                backgroundColor: getBudgetStatusColor(summary.budgetUsagePercent),
              }}
            />
          </div>
          <div className="budget-info">
            <span>{summary.budgetUsagePercent.toFixed(0)}% of budget used</span>
            <span>Budget: {formatCurrency(summary.totalBudget)}</span>
          </div>
        </div>

        {/* Budget Remaining Card */}
        <div className="summary-card">
          <div className="card-header">
            <span className="card-label">Budget Remaining</span>
          </div>
          <div 
            className="card-value"
            style={{ color: summary.budgetRemaining >= 0 ? '#10B981' : '#EF4444' }}
          >
            {summary.budgetRemaining >= 0 ? '' : '-'}
            {formatCurrency(Math.abs(summary.budgetRemaining))}
          </div>
          <div className="card-subtitle">
            {summary.budgetRemaining >= 0 
              ? 'You\'re within budget! 🎉' 
              : 'You\'ve exceeded your budget!'}
          </div>
        </div>

        {/* Transactions Count Card */}
        <div className="summary-card">
          <div className="card-header">
            <span className="card-label">Transactions</span>
          </div>
          <div className="card-value">{expenses.length}</div>
          <div className="card-subtitle">Total expenses recorded</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Category Breakdown Pie Chart */}
        <div className="chart-card pie-chart-card">
          <h3 className="chart-title">Spending by Category</h3>
          {pieChartData.length > 0 ? (
            <div className="pie-chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => 
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    labelLine={false}
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [formatCurrency(value), 'Amount']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="chart-empty">
              <p>No spending data to display</p>
            </div>
          )}
        </div>

        {/* Spending Trend Chart */}
        <div className="chart-card trend-chart-card">
          <h3 className="chart-title">Spending Trend (Last 14 Days)</h3>
          <div className="trend-chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart
                data={summary.dailyTrend}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A90A4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4A90A4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatTrendDate}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={{ stroke: '#E5E7EB' }}
                />
                <YAxis
                  tickFormatter={(value) => `$${value}`}
                  tick={{ fontSize: 12, fill: '#6B7280' }}
                  tickLine={false}
                  axisLine={{ stroke: '#E5E7EB' }}
                />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), 'Spent']}
                  labelFormatter={(label) => formatTrendDate(label)}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#4A90A4"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Category Budget Progress */}
      <div className="budget-breakdown-card">
        <h3 className="chart-title">Budget by Category</h3>
        <div className="category-budgets">
          {EXPENSE_CATEGORIES.map(category => {
            const spent = expenses
              .filter(exp => exp.category === category)
              .reduce((sum, exp) => sum + exp.amount, 0);
            const categoryBudget = budget.byCategory[category];
            const usage = categoryBudget > 0 ? (spent / categoryBudget) * 100 : 0;
            
            return (
              <div key={category} className="category-budget-item">
                <div className="category-budget-header">
                  <div className="category-budget-info">
                    <span
                      className="category-dot"
                      style={{ backgroundColor: CATEGORY_COLORS[category] }}
                    />
                    <span className="category-name">{category}</span>
                  </div>
                  <div className="category-budget-amounts">
                    <span className="spent-amount">{formatCurrency(spent)}</span>
                    <span className="budget-separator">/</span>
                    <span className="budget-amount">{formatCurrency(categoryBudget)}</span>
                  </div>
                </div>
                <div className="category-progress-bar">
                  <div
                    className="category-progress"
                    style={{
                      width: `${Math.min(usage, 100)}%`,
                      backgroundColor: getBudgetStatusColor(usage),
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
