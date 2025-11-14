"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Receipt } from "lucide-react";

import { fetchRecentTransactions } from "@/lib/api/transactions";
import { DEFAULT_CATEGORIES } from "@/lib/constants/categories";
import type { Transaction } from "@/lib/types";
import { Card } from "@/components/ui/card";

const FALLBACK_DATA: Transaction[] = DEFAULT_CATEGORIES.slice(0, 4).map(
  (category, idx) => ({
    id: `placeholder-${idx}`,
    userId: "placeholder",
    date: new Date(Date.now() - idx * 86_400_000).toISOString().slice(0, 10),
    amount: 5000 + idx * 1200,
    category,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    synced: true,
    description: "サンプルデータ",
    receiptUrl: null,
  }),
);

export function TransactionList() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const remote = await fetchRecentTransactions();
      if (mounted) {
        setTransactions(remote.length ? remote : FALLBACK_DATA);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">最新の記録</p>
          <h2 className="text-2xl font-semibold text-zinc-900">トランザクション履歴</h2>
        </div>
        <button className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-500 transition hover:text-emerald-400">
          すべて表示
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-600">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">{transaction.category}</p>
                <p className="text-xs text-zinc-500">
                  {transaction.date} ・ {transaction.description ?? "メモなし"}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-base font-semibold text-zinc-900">
                ¥{transaction.amount.toLocaleString()}
              </p>
              {!transaction.synced && (
                <p className="text-xs text-amber-500">同期待ち</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

