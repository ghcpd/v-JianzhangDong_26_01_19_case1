/**
 * Dashboard Component
 * 
 * Displays comprehensive spending summary with visual charts:
 * - Total spending overview
 * - Category breakdown (pie chart)
 * - Monthly spending trend (line chart)
 * - Budget usage indicator
 * 
 * Design Notes:
 * - Card-based layout with soft shadows for depth
 * - Color scheme: Blue (#4A90E2) for primary, complementary colors for categories
 * - Spacing: 20px margins between cards, 16px padding inside
 * - Typography: Bold headers (18px), regular body text (14px)
 */

import React from 'react';
import { PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, ResponsiveContainer } from 'recharts';
import { Expense, CategoryTotal, MonthlyTotal } from '../types/expense';
import './Dashboard.css';

interface DashboardProps {
  expenses: Expense[];
  monthlyBudget: number;
}

const Dashboard: React.FC<DashboardProps> = ({ expenses, monthlyBudget }) => {
  // Color palette for category pie chart
  // Carefully selected for visual distinction and aesthetic appeal
  const CATEGORY_COLORS: { [key: string]: string } = {
    'Food': '#FF6B6B',           // Coral red
    'Transport': '#4ECDC4',      // Turquoise
    'Entertainment': '#FFE66D',  // Sunny yellow
    'Shopping': '#A8E6CF',       // Mint green
    'Healthcare': '#FF8B94',     // Pink
    'Bills': '#C7CEEA',          // Lavender
    'Other': '#B4B4B4'           // Gray
  };

  // Calculate total spending
  const totalSpending = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Calculate category breakdown for pie chart
  const categoryBreakdown: CategoryTotal[] = React.useMemo(() => {
    const categoryTotals: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });

    return Object.entries(categoryTotals).map(([category, total]) => ({
      category: category as any,
      total,
      percentage: totalSpending > 0 ? (total / totalSpending) * 100 : 0
    }));
  }, [expenses, totalSpending]);

  // Calculate monthly spending trend for line chart
  const monthlySpending: MonthlyTotal[] = React.useMemo(() => {
    const monthlyTotals: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      monthlyTotals[monthKey] = (monthlyTotals[monthKey] || 0) + expense.amount;
    });

    return Object.entries(monthlyTotals)
      .map(([month, total]) => ({ month, total }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());
  }, [expenses]);

  // Calculate budget usage percentage
  const budgetUsage = monthlyBudget > 0 ? (totalSpending / monthlyBudget) * 100 : 0;
  const budgetStatus = budgetUsage > 100 ? 'over-budget' : budgetUsage > 80 ? 'warning' : 'safe';

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">📊 Spending Summary Dashboard</h2>
      
      {/* Summary Cards Row */}
      <div className="summary-cards">
        {/* Total Spending Card */}
        <div className="summary-card total-card">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <h3>Total Spending</h3>
            <p className="amount">${totalSpending.toFixed(2)}</p>
          </div>
        </div>

        {/* Monthly Budget Card */}
        <div className="summary-card budget-card">
          <div className="card-icon">🎯</div>
          <div className="card-content">
            <h3>Monthly Budget</h3>
            <p className="amount">${monthlyBudget.toFixed(2)}</p>
          </div>
        </div>

        {/* Budget Usage Card */}
        <div className={`summary-card usage-card ${budgetStatus}`}>
          <div className="card-icon">📈</div>
          <div className="card-content">
            <h3>Budget Usage</h3>
            <p className="amount">{budgetUsage.toFixed(1)}%</p>
            <div className="progress-bar">
              <div 
                className={`progress-fill ${budgetStatus}`}
                style={{ width: `${Math.min(budgetUsage, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Number of Transactions Card */}
        <div className="summary-card transactions-card">
          <div className="card-icon">📝</div>
          <div className="card-content">
            <h3>Transactions</h3>
            <p className="amount">{expenses.length}</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-container">
        {/* Category Breakdown Pie Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Category Breakdown</h3>
          {categoryBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  dataKey="total"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.category}: $${entry.total.toFixed(2)}`}
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.category]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No expenses to display</div>
          )}
          
          {/* Category Legend */}
          <div className="category-legend">
            {categoryBreakdown.map(item => (
              <div key={item.category} className="legend-item">
                <span 
                  className="legend-color" 
                  style={{ backgroundColor: CATEGORY_COLORS[item.category] }}
                ></span>
                <span className="legend-label">
                  {item.category}: ${item.total.toFixed(2)} ({item.percentage.toFixed(1)}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Spending Trend Line Chart */}
        <div className="chart-card">
          <h3 className="chart-title">Monthly Spending Trend</h3>
          {monthlySpending.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlySpending}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#666', fontSize: 12 }}
                />
                <YAxis 
                  tick={{ fill: '#666', fontSize: 12 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Spending']}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #ddd',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#4A90E2" 
                  strokeWidth={3}
                  name="Monthly Spending"
                  dot={{ fill: '#4A90E2', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No data to display</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
