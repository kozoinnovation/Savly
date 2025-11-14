"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'ja' | 'en';
type Currency = 'JPY' | 'USD' | 'EUR' | 'GBP' | 'CNY';

type LanguageProviderProps = {
  children: React.ReactNode;
  defaultLanguage?: Language;
  defaultCurrency?: Currency;
};

type LanguageProviderState = {
  language: Language;
  setLanguage: (language: Language) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  t: (key: string) => string;
  formatCurrency: (amount: number) => string;
};

const translations = {
  ja: {
    // Header
    'nav.home': 'ホーム',
    'nav.budgets': '予算',
    'nav.settings': '設定',
    'nav.logout': 'ログアウト',
    
    // Auth Page
    'auth.login': 'ログイン',
    'auth.signup': 'サインアップ',
    'auth.email': 'メールアドレス',
    'auth.password': 'パスワード',
    'auth.loginWith': 'でログイン',
    'auth.google': 'Google',
    'auth.apple': 'Apple',
    'auth.forgotPassword': 'パスワードを忘れた？',
    'auth.createAccount': 'アカウント作成はこちら',
    'auth.haveAccount': 'ログインはこちら',
    'auth.createAccountDesc': 'アカウントを作成して、お金の管理を始めましょう',
    'auth.loginDesc': 'アカウントにログインしてください',
    'auth.resetPassword': 'パスワードリセット',
    'auth.resetDesc': '登録済みのメールアドレスにリセットリンクを送信します',
    'auth.sendResetEmail': 'リセットメール送信',
    'auth.or': 'または',
    
    // Dashboard
    'dashboard.currentBalance': '現在の残高',
    'dashboard.oneYearForecast': '1年後の貯蓄予測合計',
    'dashboard.excellentPace': '貯蓄ペースは優秀です！',
    'dashboard.forecastAdjustment': '予測調整',
    'dashboard.vsLastMonth': '先月比',
    'dashboard.assetTrend': '資産推移',
    'dashboard.assetTrendDesc': '過去6ヶ月の実績と今後3ヶ月の予測',
    'dashboard.actual': '実績',
    'dashboard.predicted': '予測',
    'dashboard.balance': '残高',
    'dashboard.monthlyIncome': '今月の収入',
    'dashboard.monthlyExpense': '今月の支出',
    'dashboard.monthlySavings': '今月の貯蓄',
    'dashboard.vsLastMonthShort': '前月比',
    'dashboard.categoryExpense': 'カテゴリ別支出',
    'dashboard.categoryExpenseDesc': '今月の支出内訳',
    'dashboard.totalExpense': '合計支出',
    'dashboard.topCategory': '最多カテゴリ',
    'dashboard.budgetProgress': '予算進捗',
    'dashboard.budgetProgressDesc': 'カテゴリ別の使用状況',
    'dashboard.overBudget': '超過',
    'dashboard.recentTransactions': '最近の取引',
    'dashboard.recentTransactionsDesc': '直近の入出金履歴',
    'dashboard.date': '日付',
    'dashboard.category': 'カテゴリ',
    'dashboard.description': '説明',
    'dashboard.amount': '金額',
    
    // Categories
    'category.food': '食費',
    'category.transport': '交通費',
    'category.housing': '住居費',
    'category.utilities': '光熱費',
    'category.healthcare': '医療費',
    'category.clothing': '衣料品',
    'category.entertainment': '娯楽',
    'category.education': '教育',
    'category.shopping': '買い物',
    'category.other': 'その他',
    
    // Transaction Form
    'transaction.add': '取引を追加',
    'transaction.type': '種別',
    'transaction.expense': '支出',
    'transaction.income': '収入',
    'transaction.amount': '金額',
    'transaction.amountRequired': '金額は必須です',
    'transaction.amountMin': '0以上の値を入力してください',
    'transaction.category': 'カテゴリ',
    'transaction.categoryRequired': 'カテゴリは必須です',
    'transaction.selectCategory': 'カテゴリを選択',
    'transaction.date': '日付',
    'transaction.selectDate': '日付を選択',
    'transaction.memo': 'メモ（任意）',
    'transaction.memoPlaceholder': 'メモを入力...',
    'transaction.receipt': 'レシート（任意）',
    'transaction.uploadImage': 'クリックして画像をアップロード',
    'transaction.cancel': 'キャンセル',
    'transaction.save': '保存',
    'transaction.saved': '取引を保存しました',
    
    // Budgets Page
    'budgets.title': '月次予算設定',
    'budgets.description': '各カテゴリの月次予算を設定してください',
    'budgets.total': '合計予算',
    'budgets.monthlyBudget': '月次予算額',
    'budgets.notification': 'この金額を超えると通知が送信されます',
    'budgets.save': '保存',
    'budgets.saved': '予算を保存しました',
    'budgets.tips': '予算管理のヒント',
    'budgets.tip1': '収入の50%を固定費、30%を変動費、20%を貯蓄に配分するのが理想です',
    'budgets.tip2': '予算を超過した場合は翌月の予算を見直しましょう',
    'budgets.tip3': '毎月の支出パターンを確認して、削減できる項目を見つけましょう',
    
    // Settings Page
    'settings.title': 'アプリ設定',
    'settings.description': 'Savlyの設定をカスタマイズできます',
    'settings.theme': 'テーマ',
    'settings.themeDesc': 'アプリの表示テーマを選択',
    'settings.themeLight': 'ライト',
    'settings.themeDark': 'ダーク',
    'settings.themeSystem': 'システム',
    'settings.language': '言語',
    'settings.languageDesc': 'アプリの表示言語を選択',
    'settings.currency': '通貨',
    'settings.currencyDesc': 'アプリで使用する通貨を選択',
    'settings.languageJa': '日本語',
    'settings.languageEn': 'English',
    'settings.notifications': '通知',
    'settings.notificationsDesc': '予算超過時に通知を受け取る',
    'settings.syncStatus': '同期ステータス',
    'settings.online': 'オンライン',
    'settings.offline': 'オフライン',
    'settings.syncNow': '今すぐ同期',
    'settings.synced': 'データを同期しました',
    'settings.export': 'データエクスポート',
    'settings.exportDesc': '取引データをエクスポートしてバックアップできます',
    'settings.exportCSV': 'CSVファイルとしてエクスポート',
    'settings.exportJSON': 'JSONファイルとしてエクスポート',
    'settings.exportedCSV': 'CSVファイルをダウンロードしました',
    'settings.exportedJSON': 'JSONファイルをダウンロードしました',
    'settings.account': 'アカウント',
    'settings.accountDesc': 'アカウント設定とログアウト',
    'settings.logout': 'ログアウト',
    'settings.version': 'バージョン情報',
    'settings.versionNumber': 'バージョン',
    'settings.lastUpdate': '最終更新',
    'settings.tagline': 'シンプルに、お金を守る。',
    
    // Footer
    'footer.version': 'Savly v1.0.0 - シンプルに、お金を守る。',
    'footer.install': 'アプリをインストール',
    
    // Toast Messages
    'toast.loggedIn': 'ログインしました',
    'toast.accountCreated': 'アカウントを作成しました',
    'toast.loggedOut': 'ログアウトしました',
    'toast.online': 'オンラインに戻りました',
    'toast.offline': 'オフライン中です。データはローカルに保存されます',
    'toast.passwordReset': 'パスワードリセットメールを送信しました',
    'toast.emailRequired': 'メールアドレスを入力してください',
  },
  en: {
    // Header
    'nav.home': 'Home',
    'nav.budgets': 'Budgets',
    'nav.settings': 'Settings',
    'nav.logout': 'Logout',
    
    // Auth Page
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.loginWith': 'Login with',
    'auth.google': 'Google',
    'auth.apple': 'Apple',
    'auth.forgotPassword': 'Forgot password?',
    'auth.createAccount': 'Create an account',
    'auth.haveAccount': 'Already have an account?',
    'auth.createAccountDesc': 'Create an account to start managing your money',
    'auth.loginDesc': 'Login to your account',
    'auth.resetPassword': 'Reset Password',
    'auth.resetDesc': 'Enter your email to receive a reset link',
    'auth.sendResetEmail': 'Send Reset Email',
    'auth.or': 'or',
    
    // Dashboard
    'dashboard.currentBalance': 'Current Balance',
    'dashboard.oneYearForecast': '1-Year Total Savings Forecast',
    'dashboard.excellentPace': 'Excellent Saving Pace!',
    'dashboard.forecastAdjustment': 'Forecast Adjustment',
    'dashboard.vsLastMonth': 'vs last month',
    'dashboard.assetTrend': 'Asset Trend',
    'dashboard.assetTrendDesc': 'Past 6 months actual and 3 months forecast',
    'dashboard.actual': 'Actual',
    'dashboard.predicted': 'Forecast',
    'dashboard.balance': 'Balance',
    'dashboard.monthlyIncome': 'This Month Income',
    'dashboard.monthlyExpense': 'This Month Expense',
    'dashboard.monthlySavings': 'This Month Savings',
    'dashboard.vsLastMonthShort': 'vs last month',
    'dashboard.categoryExpense': 'Expense by Category',
    'dashboard.categoryExpenseDesc': 'This month breakdown',
    'dashboard.totalExpense': 'Total Expense',
    'dashboard.topCategory': 'Top',
    'dashboard.budgetProgress': 'Budget Progress',
    'dashboard.budgetProgressDesc': 'Category usage status',
    'dashboard.overBudget': 'Over',
    'dashboard.recentTransactions': 'Recent Transactions',
    'dashboard.recentTransactionsDesc': 'Latest income and expenses',
    'dashboard.date': 'Date',
    'dashboard.category': 'Category',
    'dashboard.description': 'Description',
    'dashboard.amount': 'Amount',
    
    // Categories
    'category.food': 'Food',
    'category.transport': 'Transport',
    'category.housing': 'Housing',
    'category.utilities': 'Utilities',
    'category.healthcare': 'Healthcare',
    'category.clothing': 'Clothing',
    'category.entertainment': 'Entertainment',
    'category.education': 'Education',
    'category.shopping': 'Shopping',
    'category.other': 'Other',
    
    // Transaction Form
    'transaction.add': 'Add Transaction',
    'transaction.type': 'Type',
    'transaction.expense': 'Expense',
    'transaction.income': 'Income',
    'transaction.amount': 'Amount',
    'transaction.amountRequired': 'Amount is required',
    'transaction.amountMin': 'Please enter a value greater than 0',
    'transaction.category': 'Category',
    'transaction.categoryRequired': 'Category is required',
    'transaction.selectCategory': 'Select category',
    'transaction.date': 'Date',
    'transaction.selectDate': 'Select date',
    'transaction.memo': 'Memo (Optional)',
    'transaction.memoPlaceholder': 'Enter memo...',
    'transaction.receipt': 'Receipt (Optional)',
    'transaction.uploadImage': 'Click to upload image',
    'transaction.cancel': 'Cancel',
    'transaction.save': 'Save',
    'transaction.saved': 'Transaction saved',
    
    // Budgets Page
    'budgets.title': 'Monthly Budget Settings',
    'budgets.description': 'Set your monthly budget for each category',
    'budgets.total': 'Total Budget',
    'budgets.monthlyBudget': 'Monthly Budget Amount',
    'budgets.notification': 'You will receive a notification when this amount is exceeded',
    'budgets.save': 'Save',
    'budgets.saved': 'Budget saved',
    'budgets.tips': 'Budget Management Tips',
    'budgets.tip1': 'Ideally, allocate 50% of income to fixed costs, 30% to variable costs, and 20% to savings',
    'budgets.tip2': 'If you exceed your budget, review next month\'s budget',
    'budgets.tip3': 'Check your monthly spending patterns to find items where you can reduce waste',
    
    // Settings Page
    'settings.title': 'App Settings',
    'settings.description': 'Customize Savly settings',
    'settings.theme': 'Theme',
    'settings.themeDesc': 'Select app display theme',
    'settings.themeLight': 'Light',
    'settings.themeDark': 'Dark',
    'settings.themeSystem': 'System',
    'settings.language': 'Language',
    'settings.languageDesc': 'Select app display language',
    'settings.languageJa': '日本語',
    'settings.languageEn': 'English',
    'settings.currency': 'Currency',
    'settings.currencyDesc': 'Select currency to use in app',
    'settings.notifications': 'Notifications',
    'settings.notificationsDesc': 'Receive notifications when budget is exceeded',
    'settings.syncStatus': 'Sync Status',
    'settings.online': 'Online',
    'settings.offline': 'Offline',
    'settings.syncNow': 'Sync Now',
    'settings.synced': 'Data synced',
    'settings.export': 'Data Export',
    'settings.exportDesc': 'Export and backup your transaction data',
    'settings.exportCSV': 'Export as CSV',
    'settings.exportJSON': 'Export as JSON',
    'settings.exportedCSV': 'CSV file downloaded',
    'settings.exportedJSON': 'JSON file downloaded',
    'settings.account': 'Account',
    'settings.accountDesc': 'Account settings and logout',
    'settings.logout': 'Logout',
    'settings.version': 'Version Information',
    'settings.versionNumber': 'Version',
    'settings.lastUpdate': 'Last Update',
    'settings.tagline': 'Simply protect your money.',
    
    // Footer
    'footer.version': 'Savly v1.0.0 - Simply protect your money.',
    'footer.install': 'Install App',
    
    // Toast Messages
    'toast.loggedIn': 'Logged in',
    'toast.accountCreated': 'Account created',
    'toast.loggedOut': 'Logged out',
    'toast.online': 'Back online',
    'toast.offline': 'Offline. Data will be saved locally',
    'toast.passwordReset': 'Password reset email sent',
    'toast.emailRequired': 'Please enter email address',
  },
};

const currencySymbols: Record<Currency, string> = {
  JPY: '¥',
  USD: '$',
  EUR: '€',
  GBP: '£',
  CNY: '¥',
};

const LanguageProviderContext = createContext<LanguageProviderState | undefined>(undefined);

export function LanguageProvider({
  children,
  defaultLanguage = 'ja',
  defaultCurrency = 'JPY',
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(defaultLanguage);
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);

  useEffect(() => {
    const stored = localStorage.getItem('savly-language') as Language;
    if (stored && (stored === 'ja' || stored === 'en')) {
      setLanguage(stored);
    }
    
    const storedCurrency = localStorage.getItem('savly-currency') as Currency;
    if (storedCurrency && ['JPY', 'USD', 'EUR', 'GBP', 'CNY'].includes(storedCurrency)) {
      setCurrency(storedCurrency);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('savly-language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('savly-currency', currency);
  }, [currency]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ja']] || key;
  };

  const formatCurrency = (amount: number): string => {
    const symbol = currencySymbols[currency];
    return `${symbol}${amount.toLocaleString()}`;
  };

  return (
    <LanguageProviderContext.Provider value={{ language, setLanguage, currency, setCurrency, t, formatCurrency }}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

