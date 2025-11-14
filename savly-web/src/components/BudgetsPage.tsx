"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Utensils, Car, Home as HomeIcon, Heart, Shirt, Smartphone, Plane, GraduationCap, ShoppingCart, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from './LanguageProvider';

type CategoryBudget = {
  category: string;
  icon: any;
  budget: number;
  color: string;
};

const initialBudgets: CategoryBudget[] = [
  { category: 'food', icon: Utensils, budget: 70000, color: '#60A5FA' },
  { category: 'transport', icon: Car, budget: 30000, color: '#34D399' },
  { category: 'housing', icon: HomeIcon, budget: 120000, color: '#A78BFA' },
  { category: 'utilities', icon: Smartphone, budget: 20000, color: '#FBBF24' },
  { category: 'healthcare', icon: Heart, budget: 10000, color: '#F472B6' },
  { category: 'clothing', icon: Shirt, budget: 20000, color: '#34D399' },
  { category: 'entertainment', icon: Plane, budget: 40000, color: '#F87171' },
  { category: 'education', icon: GraduationCap, budget: 15000, color: '#A78BFA' },
  { category: 'shopping', icon: ShoppingCart, budget: 30000, color: '#FBBF24' },
  { category: 'other', icon: Briefcase, budget: 50000, color: '#6B7280' },
];

export default function BudgetsPage() {
  const { t, formatCurrency } = useLanguage();
  const [budgets, setBudgets] = useState<CategoryBudget[]>(initialBudgets);

  const handleBudgetChange = (category: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setBudgets(prev => 
      prev.map(b => b.category === category ? { ...b, budget: numValue } : b)
    );
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);

  const handleSave = () => {
    // User will implement Supabase upsert logic
    console.log('Saving budgets:', budgets);
    toast.success(t('budgets.saved'));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('budgets.title')}</CardTitle>
          <CardDescription>
            {t('budgets.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-primary/10 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{t('budgets.total')}</span>
              <span className="text-primary">
                {formatCurrency(totalBudget)}
              </span>
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {budgets.map((budget) => {
              const Icon = budget.icon;
              return (
                <AccordionItem key={budget.category} value={budget.category}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: `${budget.color}20` }}
                      >
                        <Icon className="h-5 w-5" style={{ color: budget.color }} />
                      </div>
                      <div className="flex items-center justify-between flex-1 pr-4">
                        <span>{t(`category.${budget.category}`)}</span>
                        <span className="text-muted-foreground">
                          {formatCurrency(budget.budget)}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="pt-4 pb-2 px-4 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`budget-${budget.category}`}>
                          {t('budgets.monthlyBudget')}
                        </Label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            ¥
                          </span>
                          <Input
                            id={`budget-${budget.category}`}
                            type="number"
                            value={budget.budget}
                            onChange={(e) => handleBudgetChange(budget.category, e.target.value)}
                            className="pl-8"
                            min="0"
                            step="1000"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {t('budgets.notification')}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          <div className="mt-6 flex justify-end">
            <Button onClick={handleSave} className="w-full sm:w-auto">
              {t('budgets.save')}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('budgets.tips')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• {t('budgets.tip1')}</p>
          <p>• {t('budgets.tip2')}</p>
          <p>• {t('budgets.tip3')}</p>
        </CardContent>
      </Card>
    </div>
  );
}


