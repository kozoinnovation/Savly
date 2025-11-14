"use client";

import { createRemoteTransaction } from "@/lib/api/transactions";
import { savePendingTransaction } from "@/lib/cache/indexed-db";
import type { Transaction, TransactionInput } from "@/lib/types";

export async function queueTransaction(input: TransactionInput) {
  const optimistic: Transaction = {
    id: crypto.randomUUID(),
    userId: input.userId,
    date: input.date,
    amount: input.amount,
    category: input.category,
    description: input.description,
    receiptUrl: input.receiptUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    synced: false,
  };

  try {
    const saved = await createRemoteTransaction(input);
    return saved;
  } catch (error) {
    console.warn("[Savly] Remote insert failed, queuing locally.", error);
    await savePendingTransaction(optimistic);
    return optimistic;
  }
}

export async function syncPendingTransactions() {
  // TODO: 実際のオンライン検知・Supabaseリスナーと組み合わせる
  // 初期フェーズではNext.js Web版のローカルキューのみ管理する
  return;
}

