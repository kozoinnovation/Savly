"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowUp, ArrowDown, TrendingUp, Plus, Sparkles, Wallet } from 'lucide-react';
import TransactionForm from './TransactionForm';
import CategoryPieChart from './CategoryPieChart';
import { useLanguage } from './LanguageProvider';

export default function MobileDashboard() {
  const { t, language, formatCurrency } = useLanguage();
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Mock data
  const mockSummary = {
    income: 450000,
    expense: 275000,
    balance: 175000,
  };

  const currentBalance = 1625000;
  const incomeChange = 4.2;
  const expenseChange = -2.1;
  const balanceChange = 25.0;
  const yearlyPrediction = 2725000;
  const monthlyGrowth = 175000;

  const mockCategoryData = [
    { value: 85000, budget: 70000, color: '#60A5FA', category: 'food' },
    { value: 45000, budget: 30000, color: '#34D399', category: 'transport' },
    { value: 35000, budget: 40000, color: '#F87171', category: 'entertainment' },
    { value: 55000, budget: 20000, color: '#A78BFA', category: 'utilities' },
    { value: 40000, budget: 50000, color: '#FBBF24', category: 'shopping' },
    { value: 15000, budget: 50000, color: '#6B7280', category: 'other' },
  ];

  const totalExpense = mockCategoryData.reduce((sum, cat) => sum + cat.value, 0);
  const topCategory = mockCategoryData.reduce((prev, current) => 
    prev.value > current.value ? prev : current
  );

  const handleFormSubmit = (data: any) => {
    console.log('Transaction submitted:', data);
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Quick Stats - Income & Expense */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="pt-4 pb-4 px-4">
            <div className="text-xs text-muted-foreground mb-1">{t('dashboard.monthlyIncome')}</div>
            <div className="text-xl text-green-500 mb-1">{formatCurrency(mockSummary.income)}</div>
            <div className="flex items-center gap-1 text-xs">
              <ArrowUp className="h-3 w-3 text-green-500" />
              <span className="text-green-500">{incomeChange}%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 pb-4 px-4">
            <div className="text-xs text-muted-foreground mb-1">{t('dashboard.monthlyExpense')}</div>
            <div className="text-xl text-red-500 mb-1">{formatCurrency(mockSummary.expense)}</div>
            <div className="flex items-center gap-1 text-xs">
              <ArrowDown className="h-3 w-3 text-green-500" />
              <span className="text-green-500">{Math.abs(expenseChange)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Savings Card */}
      <Card className="border-2 border-[#FBBF24]/20 bg-gradient-to-br from-[#FBBF24]/5 to-[#FBBF24]/10">
        <CardContent className="pt-4 pb-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-full bg-[#FBBF24]/10">
              <TrendingUp className="h-5 w-5" style={{ color: '#FBBF24' }} />
            </div>
            <div className="flex-1 space-y-2">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  {t('dashboard.monthlySavings')}
                </p>
                <div className="text-2xl" style={{ color: '#FBBF24' }}>
                  {formatCurrency(mockSummary.balance)}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <ArrowUp className="h-3 w-3 text-green-500" />
                <span className="text-muted-foreground">
                  {t('dashboard.vsLastMonth')} <span className="text-green-500">+{balanceChange.toFixed(1)}%</span>
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Savings & Forecast Cards */}
      <div className="grid grid-cols-1 gap-4">
        {/* Current Savings Card */}
        <Card className="border-2 border-[#34D399]/20 bg-gradient-to-br from-[#34D399]/5 to-[#34D399]/10">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-[#34D399]/10">
                <Wallet className="h-5 w-5" style={{ color: '#34D399' }} />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {t('dashboard.currentBalance')}
                  </p>
                  <div className="text-2xl" style={{ color: '#34D399' }}>
                    {formatCurrency(currentBalance)}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {balanceChange >= 0 ? (
                    <ArrowUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <ArrowDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className="text-muted-foreground">
                    {t('dashboard.vsLastMonth')} <span className={balanceChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                      {balanceChange >= 0 ? '+' : ''}{balanceChange.toFixed(1)}%
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Forecast Card */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-full bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {t('dashboard.oneYearForecast')}
                  </p>
                  <div className="text-2xl text-primary">
                    {formatCurrency(yearlyPrediction)}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-muted-foreground">
                    {language === 'ja' ? '月間成長' : 'Monthly Growth'} <span className="text-green-500">+{formatCurrency(monthlyGrowth)}</span>
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Spending by Category - Modern Pie Chart */}
      <CategoryPieChart
        data={mockCategoryData}
        totalExpense={totalExpense}
        topCategory={topCategory}
        isMobile
      />

      {/* Floating Action Button */}
      <Button
        size="lg"
        className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-lg z-40"
        onClick={() => setIsFormOpen(true)}
      >
        <Plus className="h-6 w-6" />
      </Button>

      <TransactionForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}

