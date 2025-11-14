"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { DEFAULT_CATEGORIES } from "@/lib/constants/categories";
import { queueTransaction } from "@/lib/sync/offline-sync";
import type { Category, Transaction } from "@/lib/types";
import { Card } from "@/components/ui/card";

const schema = z.object({
  amount: z.number().positive("金額は正の数で入力してください"),
  category: z.string(),
  date: z.string(),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function TransactionForm() {
  const [preview, setPreview] = useState<Transaction | null>(null);
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount: undefined,
      category: DEFAULT_CATEGORIES[0],
      date: new Date().toISOString().slice(0, 10),
      description: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      const userId = "placeholder-user"; // TODO: Supabase Auth 連携時に置き換え
      const result = await queueTransaction({
        userId,
        amount: values.amount,
        category: values.category as Category,
        date: values.date,
        description: values.description,
        receiptUrl: undefined,
      });

      setPreview(result);
      form.reset({
        amount: undefined,
        category: DEFAULT_CATEGORIES[0],
        date: new Date().toISOString().slice(0, 10),
        description: "",
      });
    });
  };

  return (
    <Card>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-zinc-500">クイック入力</p>
          <h2 className="mt-1 text-2xl font-semibold text-zinc-900">最新の支出を記録</h2>
        </div>

        <form
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <label className="flex flex-col gap-2 text-sm text-zinc-600">
            金額 (円)
            <input
              type="number"
              step="0.01"
              className="rounded-xl border border-zinc-200 px-3 py-2 text-base font-semibold text-zinc-900 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              {...form.register("amount", { valueAsNumber: true })}
            />
            {form.formState.errors.amount && (
              <span className="text-xs text-rose-500">
                {form.formState.errors.amount.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-600">
            カテゴリ
            <select
              className="rounded-xl border border-zinc-200 px-3 py-2 text-base font-semibold text-zinc-900 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              {...form.register("category")}
            >
              {DEFAULT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-600">
            日付
            <input
              type="date"
              className="rounded-xl border border-zinc-200 px-3 py-2 text-base font-semibold text-zinc-900 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              {...form.register("date")}
            />
            {form.formState.errors.date && (
              <span className="text-xs text-rose-500">
                {form.formState.errors.date.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-2 text-sm text-zinc-600 md:col-span-2">
            メモ
            <textarea
              className="min-h-[100px] rounded-xl border border-zinc-200 px-3 py-2 text-base text-zinc-900 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              placeholder="レシートのメモを残せます"
              {...form.register("description")}
            />
          </label>

          <button
            type="submit"
            disabled={isPending}
            className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            トランザクションを保存
          </button>
        </form>

        {preview && (
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 p-4 text-sm text-emerald-900">
            <p className="font-semibold">保存済みのプレビュー</p>
            <p className="mt-1">
              {preview.date} / {preview.category} / ¥{preview.amount.toLocaleString()}
            </p>
            {!preview.synced && (
              <p className="mt-1 text-xs">オフラインキューに保存されました。接続時に自動同期します。</p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

