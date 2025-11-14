"use client";

import { useMemo } from "react";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";

import { CATEGORY_COLORS, DEFAULT_CATEGORIES } from "@/lib/constants/categories";
import { Card } from "@/components/ui/card";

ChartJS.register(ArcElement, Tooltip, Legend);

export function CategoryChart() {
  const data = useMemo(() => {
    const values = DEFAULT_CATEGORIES.slice(0, 6).map((category, idx) => ({
      category,
      total: 12000 + idx * 3000,
    }));

    return {
      labels: values.map((item) => item.category),
      datasets: [
        {
          label: "支出",
          data: values.map((item) => item.total),
          backgroundColor: values.map((item) => CATEGORY_COLORS[item.category]),
          borderWidth: 0,
        },
      ],
    };
  }, []);

  return (
    <Card>
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">カテゴリ別内訳</p>
          <h2 className="text-2xl font-semibold text-zinc-900">月次の支出バランス</h2>
        </div>

        <div className="relative">
          <Doughnut
            data={data}
            options={{
              responsive: true,
              cutout: "70%",
              plugins: {
                legend: {
                  position: "bottom",
                  labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                  },
                },
              },
            }}
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xs uppercase tracking-wide text-zinc-500">今月の支出</p>
            <p className="text-3xl font-semibold text-zinc-900">¥128,400</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

