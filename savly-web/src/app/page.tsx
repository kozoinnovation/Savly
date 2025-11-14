import { BudgetProgress } from "@/components/dashboard/budget-progress";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { TransactionForm } from "@/components/transactions/transaction-form";
import { TransactionList } from "@/components/transactions/transaction-list";

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent pb-16 pt-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 md:px-8">
        <header className="space-y-4 rounded-3xl bg-white/80 p-8 text-zinc-900 shadow-sm backdrop-blur">
          <p className="text-sm uppercase tracking-wide text-emerald-500">Savly Web Alpha</p>
          <h1 className="text-4xl font-bold tracking-tight">
            シンプルさに集中した家計簿を、Webでも。
          </h1>
          <p className="text-lg text-zinc-500">
            Supabaseバックエンドとリアルタイム同期を前提にしたNext.js版Savly。
            iOS / iPadOSとデータを共有しながら、ブラウザでも素早く入力できます。
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-zinc-500">
            <span className="rounded-full bg-zinc-100 px-4 py-1 font-semibold text-zinc-700">
              Supabase Realtime
            </span>
            <span className="rounded-full bg-zinc-100 px-4 py-1 font-semibold text-zinc-700">
              IndexedDB Offline Cache
            </span>
            <span className="rounded-full bg-zinc-100 px-4 py-1 font-semibold text-zinc-700">
              Chart.js Dashboard
            </span>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <TransactionForm />
            <TransactionList />
          </div>
          <div className="space-y-6">
            <CategoryChart />
            <BudgetProgress />
          </div>
        </section>
      </div>
    </div>
  );
}
