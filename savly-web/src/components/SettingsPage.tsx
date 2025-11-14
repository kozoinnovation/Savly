"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Download, Moon, Sun, Bell, FileDown, WifiOff, Wifi, Languages, DollarSign } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLanguage } from './LanguageProvider';
import { toast } from 'sonner';

type SettingsPageProps = {
  onLogout: () => void;
};

export default function SettingsPage({ onLogout }: SettingsPageProps) {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, currency, setCurrency, t } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const handleExportCSV = () => {
    // User will implement CSV export with PapaParse
    console.log('Exporting to CSV...');
    
    // Mock CSV data
    const csvData = `日付,カテゴリ,説明,金額,種別
2024-11-10,食費,スーパーマーケット,3500,支出
2024-11-01,その他,給与,500000,収入
2024-11-09,交通費,電車代,1200,支出`;
    
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `savly-export-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    toast.success(t('settings.exportedCSV'));
  };

  const handleExportJSON = () => {
    // User will implement JSON export
    console.log('Exporting to JSON...');
    
    // Mock JSON data
    const jsonData = {
      exported_at: new Date().toISOString(),
      transactions: [
        { date: '2024-11-10', category: 'food', description: 'スーパーマーケット', amount: 3500, type: 'expense' },
        { date: '2024-11-01', category: 'other', description: '給与', amount: 500000, type: 'income' },
      ],
      budgets: {
        food: 70000,
        transport: 30000,
      },
    };
    
    const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `savly-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    toast.success(t('settings.exportedJSON'));
  };

  const handleSync = () => {
    // User will implement manual sync logic
    console.log('Syncing data...');
    toast.success(t('settings.synced'));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('settings.title')}</CardTitle>
          <CardDescription>
            {t('settings.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Settings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t('settings.theme')}</Label>
                <p className="text-sm text-muted-foreground">
                  {t('settings.themeDesc')}
                </p>
              </div>
              <Select value={theme} onValueChange={(value: any) => setTheme(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center">
                      <Sun className="mr-2 h-4 w-4" />
                      {t('settings.themeLight')}
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center">
                      <Moon className="mr-2 h-4 w-4" />
                      {t('settings.themeDark')}
                    </div>
                  </SelectItem>
                  <SelectItem value="system">{t('settings.themeSystem')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Language Settings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t('settings.language')}</Label>
                <p className="text-sm text-muted-foreground">
                  {t('settings.languageDesc')}
                </p>
              </div>
              <Select value={language} onValueChange={(value: any) => setLanguage(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ja">
                    <div className="flex items-center">
                      <Languages className="mr-2 h-4 w-4" />
                      {t('settings.languageJa')}
                    </div>
                  </SelectItem>
                  <SelectItem value="en">
                    <div className="flex items-center">
                      <Languages className="mr-2 h-4 w-4" />
                      {t('settings.languageEn')}
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Currency Settings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t('settings.currency')}</Label>
                <p className="text-sm text-muted-foreground">
                  {t('settings.currencyDesc')}
                </p>
              </div>
              <Select value={currency} onValueChange={(value: any) => setCurrency(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JPY">
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4" />
                      JPY (¥)
                    </div>
                  </SelectItem>
                  <SelectItem value="USD">
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4" />
                      USD ($)
                    </div>
                  </SelectItem>
                  <SelectItem value="EUR">
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4" />
                      EUR (€)
                    </div>
                  </SelectItem>
                  <SelectItem value="GBP">
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4" />
                      GBP (£)
                    </div>
                  </SelectItem>
                  <SelectItem value="CNY">
                    <div className="flex items-center">
                      <DollarSign className="mr-2 h-4 w-4" />
                      CNY (¥)
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Notification Settings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="notifications">{t('settings.notifications')}</Label>
                <p className="text-sm text-muted-foreground">
                  {t('settings.notificationsDesc')}
                </p>
              </div>
              <Switch
                id="notifications"
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>
          </div>

          <Separator />

          {/* Sync Status */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t('settings.syncStatus')}</Label>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {isOnline ? (
                    <>
                      <Wifi className="h-4 w-4 text-green-500" />
                      <span>{t('settings.online')}</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="h-4 w-4 text-yellow-500" />
                      <span>{t('settings.offline')}</span>
                    </>
                  )}
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleSync}>
                {t('settings.syncNow')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings.export')}</CardTitle>
          <CardDescription>
            {t('settings.exportDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleExportCSV}
          >
            <FileDown className="mr-2 h-4 w-4" />
            {t('settings.exportCSV')}
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={handleExportJSON}
          >
            <Download className="mr-2 h-4 w-4" />
            {t('settings.exportJSON')}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings.account')}</CardTitle>
          <CardDescription>
            {t('settings.accountDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" onClick={onLogout} className="w-full">
            {t('settings.logout')}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('settings.version')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <div className="flex justify-between">
            <span>{t('settings.versionNumber')}</span>
            <span>1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>{t('settings.lastUpdate')}</span>
            <span>2024年11月4日</span>
          </div>
          <p className="pt-4 text-center">
            {t('settings.tagline')}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}


