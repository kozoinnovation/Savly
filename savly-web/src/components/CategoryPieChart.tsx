"use client";

import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/card';
import { useLanguage } from './LanguageProvider';

// Savlyらしいオンブランドなモノトーンカラーを意識（ダークモード前提）
// データ側でカテゴリごとに色を指定するため、この定数は参照用
// 使用推奨カラー: #60A5FA (Blue), #34D399 (Green), #F87171 (Red),
//                 #A78BFA (Purple), #FBBF24 (Amber), #F472B6 (Pink), #6B7280 (Gray)

interface CategoryData {
  category: string;
  value: number;
  color: string;
}

interface CategoryPieChartProps {
  data: CategoryData[];
  totalExpense: number;
  topCategory: CategoryData;
  isMobile?: boolean;
}

export default function CategoryPieChart({
  data,
  totalExpense,
  topCategory,
  isMobile = false,
}: CategoryPieChartProps) {
  const { t, formatCurrency } = useLanguage();

  // カスタムTooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const percentage = ((data.value / totalExpense) * 100).toFixed(1);
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border border-border rounded-lg p-3 shadow-lg"
        >
          <p className="text-sm mb-1">{t(`category.${data.payload.category}`)}</p>
          <p className="text-primary">{formatCurrency(data.value)}</p>
          <p className="text-xs text-muted-foreground">{percentage}%</p>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <Card>
        <CardHeader>
          <CardTitle className={isMobile ? 'text-base' : undefined}>
            {t('dashboard.categoryExpense')}
          </CardTitle>
          {!isMobile && (
            <CardDescription>{t('dashboard.categoryExpenseDesc')}</CardDescription>
          )}
        </CardHeader>
        <div className={isMobile ? 'px-4 pb-4' : 'px-6 pb-6'}>
          <div className="relative">
            <ResponsiveContainer 
              width="100%" 
              height={isMobile ? 280 : 320}
            >
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={isMobile ? 60 : 80}
                  outerRadius={isMobile ? 90 : 110}
                  paddingAngle={2}
                  dataKey="value"
                  animationDuration={800}
                  animationBegin={100}
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color}
                      className="transition-opacity hover:opacity-80 cursor-pointer"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* 中央に総額表示 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-xs text-muted-foreground mb-1">
                  {t('dashboard.totalExpense')}
                </p>
                <p className={`text-primary ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                  {formatCurrency(totalExpense)}
                </p>
                {!isMobile && (
                  <>
                    <p className="text-xs text-muted-foreground mt-2">
                      {t('dashboard.topCategory')}
                    </p>
                    <p className="text-sm">{t(`category.${topCategory.category}`)}</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* シンプルな凡例（下部にコンパクト配置） */}
          <div className={`flex justify-center gap-3 mt-4 flex-wrap ${isMobile ? 'gap-2' : 'gap-4'}`}>
            {data.map((entry, index) => {
              const percentage = ((entry.value / totalExpense) * 100).toFixed(0);
              return (
                <motion.div
                  key={entry.category}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className={`flex items-center gap-2 ${isMobile ? 'text-xs' : 'text-sm'}`}
                >
                  <div
                    className="w-3 h-3 rounded-full shadow-sm"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-foreground">{t(`category.${entry.category}`)}</span>
                  <span className="text-muted-foreground">{percentage}%</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

