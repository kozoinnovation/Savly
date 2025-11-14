import type { Category } from "@/lib/types";

export const DEFAULT_CATEGORIES: Category[] = [
  "食費",
  "交通費",
  "娯楽",
  "光熱費",
  "医療",
  "服飾",
  "通信",
  "貯蓄",
  "収入",
  "その他",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  食費: "#34d399",
  交通費: "#60a5fa",
  娯楽: "#f472b6",
  光熱費: "#fbbf24",
  医療: "#f87171",
  服飾: "#c084fc",
  通信: "#38bdf8",
  貯蓄: "#facc15",
  収入: "#4ade80",
  その他: "#a78bfa",
};

