"use client";

import { DEFAULT_CATEGORIES } from "@/lib/constants/categories";
import { Card } from "@/components/ui/card";

const mockBudget = DEFAULT_CATEGORIES.slice(0, 4).map((category, idx) => ({
  category,
  budget: 40000 + idx * 8000,
  spent: 12000 + idx * 6000,
}));

export function BudgetProgress() {
  return (
    <Card>
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">予算の健全性</p>
          <h2 className="text-2xl font-semibold text-zinc-900">カテゴリ別の進捗</h2>
        </div>

        <div className="space-y-4">
          {mockBudget.map((item) => {
            const ratio = Math.min(item.spent / item.budget, 1);
            const isOver = item.spent > item.budget;
            return (
              <div key={item.category} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <p className="font-semibold text-zinc-900">{item.category}</p>
                  <p className="text-zinc-500">
                    ¥{item.spent.toLocaleString()} / ¥{item.budget.toLocaleString()}
                  </p>
                </div>
                <div className="h-2 rounded-full bg-zinc-100">
                  <div
                    className={`h-2 rounded-full ${isOver ? "bg-rose-400" : "bg-emerald-400"}`}
                    style={{ width: `${ratio * 100}%` }}
                  />
                </div>
                {isOver && (
                  <p className="text-xs font-medium text-rose-500">⚠ 予算を超過しました</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

