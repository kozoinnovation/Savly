import { getBrowserSupabaseClient } from "@/lib/supabase/client";
import type { Transaction, TransactionInput } from "@/lib/types";

const TABLE = "transactions";

type TransactionRow = {
  id: string;
  user_id: string;
  date: string;
  amount: number | string;
  category: Transaction["category"];
  description?: string | null;
  receipt_url?: string | null;
  created_at: string;
  updated_at: string;
};

export async function fetchRecentTransactions(limit = 8) {
  const supabase = getBrowserSupabaseClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("date", { ascending: false })
    .limit(limit);

  if (error) {
    console.warn("[Savly] Failed to fetch transactions:", error.message);
    return [];
  }

  return data?.map(mapRowToTransaction) ?? [];
}

export async function createRemoteTransaction(input: TransactionInput) {
  const supabase = getBrowserSupabaseClient();
  const { data, error } = await supabase
    .from(TABLE)
    .insert({
      user_id: input.userId,
      date: input.date,
      amount: input.amount,
      category: input.category,
      description: input.description,
      receipt_url: input.receiptUrl,
    })
    .select("*")
    .single();

  if (error) {
    throw error;
  }

  return mapRowToTransaction(data);
}

function mapRowToTransaction(row: TransactionRow): Transaction {
  return {
    id: row.id,
    userId: row.user_id,
    date: row.date,
    amount: Number(row.amount),
    category: row.category,
    description: row.description ?? undefined,
    receiptUrl: row.receipt_url,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    synced: true,
  };
}

