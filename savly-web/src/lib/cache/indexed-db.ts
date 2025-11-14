import { openDB, type DBSchema } from "idb";

import type { Transaction } from "@/lib/types";

const DB_NAME = "savly-cache";
const DB_VERSION = 1;
const STORE_TRANSACTIONS = "transactions";

interface SavlySchema extends DBSchema {
  [STORE_TRANSACTIONS]: {
    key: string;
    value: Transaction;
  };
}

const isBrowser = () => typeof window !== "undefined";

async function getDb() {
  if (!isBrowser()) return null;

  return openDB<SavlySchema>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_TRANSACTIONS)) {
        db.createObjectStore(STORE_TRANSACTIONS, { keyPath: "id" });
      }
    },
  });
}

export async function savePendingTransaction(tx: Transaction) {
  const db = await getDb();
  if (!db) return;

  await db.put(STORE_TRANSACTIONS, tx);
}

export async function getPendingTransactions() {
  const db = await getDb();
  if (!db) return [];

  return db.getAll(STORE_TRANSACTIONS);
}

export async function deletePendingTransaction(id: string) {
  const db = await getDb();
  if (!db) return;

  await db.delete(STORE_TRANSACTIONS, id);
}

