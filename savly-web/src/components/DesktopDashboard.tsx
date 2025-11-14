"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, TrendingUp, TrendingDown, Wallet, Utensils, Car, Home as HomeIcon, Heart, Shirt, Smartphone, Plane, GraduationCap, ShoppingCart, Briefcase, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import TransactionForm from './TransactionForm';
import CategoryPieChart from './CategoryPieChart';
import { format } from 'date-fns';
import { ja, enUS } from 'date-fns/locale';
import { useLanguage } from './LanguageProvider';

// Mock data - user will replace with Supabase queries
const mockSummary = {
  income: 500000,
  expense: 325000,
  balance: 175000,
  lastMonthIncome: 480000,
  lastMonthExpense: 340000,
  lastMonthBalance: 140000,
  savingsRate: 35, // percentage
};

// Asset history for the past 6 months + future prediction - will be translated
const getMockAssetHistory = (lang: 'ja' | 'en') => {
  const months = lang === 'ja'
    ? ['6月', '7月', '8月', '9月', '10月', '11月', '12月', '1月', '2月']
    : ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  
  return [
    { month: months[0], balance: 850000, predictedBalance: null, predicted: false },
    { month: months[1], balance: 985000, predictedBalance: null, predicted: false },
    { month: months[2], balance: 1120000, predictedBalance: null, predicted: false },
    { month: months[3], balance: 1295000, predictedBalance: null, predicted: false },
    { month: months[4], balance: 1450000, predictedBalance: null, predicted: false },
    { month: months[5], balance: 1625000, predictedBalance: 1625000, predicted: false }, // 接続点
    { month: months[6], balance: null, predicted: true, predictedBalance: 1800000 },
    { month: months[7], balance: null, predicted: true, predictedBalance: 1975000 },
    { month: months[8], balance: null, predicted: true, predictedBalance: 2150000 },
  ];
};

const categoryIcons: Record<string, any> = {
  food: Utensils,
  transport: Car,
  housing: HomeIcon,
  utilities: Smartphone,
  healthcare: Heart,
  clothing: Shirt,
  entertainment: Plane,
  education: GraduationCap,
  shopping: ShoppingCart,
  other: Briefcase,
};

const mockCategoryData = [
  { value: 80000, budget: 70000, color: '#60A5FA', category: 'food' },
  { value: 25000, budget: 30000, color: '#34D399', category: 'transport' },
  { value: 120000, budget: 120000, color: '#A78BFA', category: 'housing' },
  { value: 15000, budget: 20000, color: '#FBBF24', category: 'utilities' },
  { value: 45000, budget: 40000, color: '#F87171', category: 'entertainment' },
  { value: 40000, budget: 50000, color: '#6B7280', category: 'other' },
];

const mockTransactions = [
  { id: 1, type: 'expense', amount: 3500, category: 'food', description: 'スーパーマーケット', date: new Date(2024, 10, 10) },
  { id: 2, type: 'income', amount: 500000, category: 'other', description: '給与', date: new Date(2024, 10, 1) },
  { id: 3, type: 'expense', amount: 1200, category: 'transport', description: '電車代', date: new Date(2024, 10, 9) },
  { id: 4, type: 'expense', amount: 8500, category: 'entertainment', description: '映画館', date: new Date(2024, 10, 8) },
  { id: 5, type: 'expense', amount: 25000, category: 'shopping', description: '洋服', date: new Date(2024, 10, 5) },
];

export default function DesktopDashboard() {
  const { t, language, formatCurrency } = useLanguage();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleTransactionSubmit = (data: any) => {
    // User will implement Supabase insert logic
    console.log('New transaction:', data);
  };

  // Get localized data
  const mockAssetHistory = getMockAssetHistory(language);
  const dateLocale = language === 'ja' ? ja : enUS;

  // Calculate future predictions
  const currentBalance = 1625000;
  const monthlySavings = mockSummary.income - mockSummary.expense;
  const yearlyPrediction = currentBalance + (monthlySavings * 12);
  const monthlyGrowth = monthlySavings > 0 ? monthlySavings : 0;

  // Calculate percentage changes
  const incomeChange = ((mockSummary.income - mockSummary.lastMonthIncome) / mockSummary.lastMonthIncome) * 100;
  const expenseChange = ((mockSummary.expense - mockSummary.lastMonthExpense) / mockSummary.lastMonthExpense) * 100;
  const balanceChange = ((mockSummary.balance - mockSummary.lastMonthBalance) / mockSummary.lastMonthBalance) * 100;

  // Find top category
  const topCategory = mockCategoryData.reduce((prev, current) => 
    prev.value > current.value ? prev : current
  );

  const totalExpense = mockCategoryData.reduce((sum, cat) => sum + cat.value, 0);

  return (
    <div className="space-y-6 pb-20">
      {/* Tier 1: Current Savings & Future Forecast Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Savings Card */}
        <Card className="border-2 border-[#34D399]/20 bg-gradient-to-br from-[#34D399]/5 to-[#34D399]/10">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-[#34D399]/10">
                <Wallet className="h-6 w-6" style={{ color: '#34D399' }} />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {t('dashboard.currentBalance')}
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl" style={{ color: '#34D399' }}>
                      {formatCurrency(currentBalance)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  {balanceChange >= 0 ? (
                    <ArrowUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-muted-foreground">
                    {language === 'ja' 
                      ? `${t('dashboard.vsLastMonth')} `
                      : `${t('dashboard.vsLastMonth')}: `}
                    <span className={balanceChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                      {balanceChange >= 0 ? '+' : ''}{balanceChange.toFixed(1)}%
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Future Forecast Card */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {t('dashboard.oneYearForecast')}
                  </p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl text-primary">
                      {formatCurrency(yearlyPrediction)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-muted-foreground">
                    {language === 'ja' 
                      ? `月間成長 `
                      : `Monthly Growth: `}
                    <span className="text-green-500">
                      +{formatCurrency(monthlyGrowth)}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tier 1: Asset Growth Line Chart (Stock UI) */}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.assetTrend')}</CardTitle>
          <CardDescription>{t('dashboard.assetTrendDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockAssetHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="month" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                tickFormatter={(value) => `¥${(value / 10000).toFixed(0)}万`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [formatCurrency(value), t('dashboard.balance')]}
              />
              <Legend />
              {/* Actual data line */}
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#60A5FA"
                strokeWidth={3}
                dot={{ fill: '#60A5FA', r: 5 }}
                name={t('dashboard.actual')}
                connectNulls={false}
              />
              {/* Predicted data line (dashed) */}
              <Line
                type="monotone"
                dataKey="predictedBalance"
                stroke="#60A5FA"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={{ fill: '#60A5FA', r: 5, strokeWidth: 2, stroke: '#60A5FA' }}
                name={t('dashboard.predicted')}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Today's Highlights - with previous month comparison */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t('dashboard.monthlyIncome')}</span>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-3xl text-green-500 mb-2">
              {formatCurrency(mockSummary.income)}
            </div>
            <div className="flex items-center gap-1 text-sm">
              {incomeChange >= 0 ? (
                <ArrowUp className="h-3 w-3 text-green-500" />
              ) : (
                <ArrowDown className="h-3 w-3 text-red-500" />
              )}
              {language === 'ja' ? (
                <>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                  <span className={incomeChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {incomeChange >= 0 ? '+' : ''}{Math.abs(incomeChange).toFixed(1)}%
                  </span>
                </>
              ) : (
                <>
                  <span className={incomeChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {incomeChange >= 0 ? '+' : ''}{Math.abs(incomeChange).toFixed(1)}%
                  </span>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t('dashboard.monthlyExpense')}</span>
              <TrendingDown className="h-4 w-4 text-red-500" />
            </div>
            <div className="text-3xl text-red-500 mb-2">
              {formatCurrency(mockSummary.expense)}
            </div>
            <div className="flex items-center gap-1 text-sm">
              {expenseChange <= 0 ? (
                <ArrowDown className="h-3 w-3 text-green-500" />
              ) : (
                <ArrowUp className="h-3 w-3 text-red-500" />
              )}
              {language === 'ja' ? (
                <>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                  <span className={expenseChange <= 0 ? 'text-green-500' : 'text-red-500'}>
                    {expenseChange >= 0 ? '+' : ''}{Math.abs(expenseChange).toFixed(1)}%
                  </span>
                </>
              ) : (
                <>
                  <span className={expenseChange <= 0 ? 'text-green-500' : 'text-red-500'}>
                    {expenseChange >= 0 ? '+' : ''}{Math.abs(expenseChange).toFixed(1)}%
                  </span>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t('dashboard.monthlySavings')}</span>
              <Wallet className="h-4 w-4 text-primary" />
            </div>
            <div className="text-3xl text-primary mb-2">
              {formatCurrency(mockSummary.balance)}
            </div>
            <div className="flex items-center gap-1 text-sm">
              {balanceChange >= 0 ? (
                <ArrowUp className="h-3 w-3 text-green-500" />
              ) : (
                <ArrowDown className="h-3 w-3 text-red-500" />
              )}
              {language === 'ja' ? (
                <>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                  <span className={balanceChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {balanceChange >= 0 ? '+' : ''}{Math.abs(balanceChange).toFixed(1)}%
                  </span>
                </>
              ) : (
                <>
                  <span className={balanceChange >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {balanceChange >= 0 ? '+' : ''}{Math.abs(balanceChange).toFixed(1)}%
                  </span>
                  <span className="text-muted-foreground">{t('dashboard.vsLastMonthShort')}</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier 2: Modern Category Pie Chart */}
        <CategoryPieChart
          data={mockCategoryData}
          totalExpense={totalExpense}
          topCategory={topCategory}
        />

        {/* Budget Progress - Modern Card Design */}
        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.budgetProgress')}</CardTitle>
            <CardDescription>{t('dashboard.budgetProgressDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockCategoryData.map((cat) => {
              const percentage = Math.round((cat.value / cat.budget) * 100);
              const isOverBudget = percentage > 100;
              const Icon = categoryIcons[cat.category];
              
              return (
                <div key={cat.category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="p-1.5 rounded-md"
                        style={{ backgroundColor: `${cat.color}20` }}
                      >
                        <Icon className="h-3.5 w-3.5" style={{ color: cat.color }} />
                      </div>
                      <span className="text-sm">{t(`category.${cat.category}`)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${isOverBudget ? 'text-red-500' : 'text-muted-foreground'}`}>
                        {formatCurrency(cat.value)}
                      </span>
                      <span className="text-xs text-muted-foreground">/ {formatCurrency(cat.budget)}</span>
                      {isOverBudget && (
                        <Badge variant="destructive" className="text-xs px-1.5 py-0">
                          {t('dashboard.overBudget')}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Progress
                    value={Math.min(percentage, 100)}
                    className={`h-2 ${isOverBudget ? '[&>div]:bg-red-500' : ''}`}
                    style={!isOverBudget ? { '--progress-background': cat.color } as any : {}}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions - Enhanced */}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.recentTransactions')}</CardTitle>
          <CardDescription>{t('dashboard.recentTransactionsDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('dashboard.date')}</TableHead>
                  <TableHead>{t('dashboard.category')}</TableHead>
                  <TableHead>{t('dashboard.description')}</TableHead>
                  <TableHead className="text-right">{t('dashboard.amount')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTransactions.map((transaction) => {
                  const Icon = categoryIcons[transaction.category] || Briefcase;
                  const categoryInfo = mockCategoryData.find(c => c.category === transaction.category);
                  return (
                    <TableRow key={transaction.id} className="hover:bg-muted/50">
                      <TableCell className="text-sm text-muted-foreground">
                        {format(transaction.date, 'MM/dd', { locale: dateLocale })}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div 
                            className="p-1.5 rounded-md"
                            style={{ backgroundColor: `${categoryInfo?.color || '#6b7280'}20` }}
                          >
                            <Icon className="h-3.5 w-3.5" style={{ color: categoryInfo?.color || '#6b7280' }} />
                          </div>
                          <span className="text-sm hidden sm:inline">
                            {t(`category.${categoryInfo?.category || 'other'}`)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{transaction.description}</TableCell>
                      <TableCell className={`text-right ${transaction.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                        <div className="flex items-center justify-end gap-1">
                          {transaction.type === 'income' ? (
                            <ArrowUp className="h-3 w-3" />
                          ) : (
                            <ArrowDown className="h-3 w-3" />
                          )}
                          <span>{formatCurrency(transaction.amount)}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Floating Action Button */}
      <Button
        className="fixed bottom-6 right-6 rounded-full h-14 w-14 shadow-lg z-40"
        size="icon"
        onClick={() => setIsFormOpen(true)}
      >
        <Plus className="h-6 w-6" />
      </Button>

      <TransactionForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleTransactionSubmit}
      />
    </div>
  );
}

