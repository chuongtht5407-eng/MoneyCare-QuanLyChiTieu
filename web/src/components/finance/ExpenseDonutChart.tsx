import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/finance';
import { EmptyState } from '../common/EmptyState';

export interface CategoryExpenseData {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

interface ExpenseDonutChartProps {
  data: CategoryExpenseData[];
  totalExpense: number;
}

export const ExpenseDonutChart: React.FC<ExpenseDonutChartProps> = ({
  data,
  totalExpense,
}) => {
  const chartData = [...data]
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);

  return (
    <section
      aria-label="Phân bổ chi tiêu"
      className="fintech-card rounded-[22px] p-4 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-bold text-[#142348] tracking-[-0.01em]">
          Phân bổ chi tiêu
        </h3>
        {chartData.length > 0 && (
          <span className="text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2.5 py-0.5 rounded-full font-tabular">
            {chartData.length} danh mục
          </span>
        )}
      </div>

      {chartData.length === 0 ? (
        <EmptyState
          title="Chưa có khoản chi tiêu"
          description="Phân bổ theo danh mục sẽ hiển thị khi có giao dịch chi tiêu trong kỳ này."
          icon={<PieChartIcon className="w-5 h-5 stroke-[2]" />}
        />
      ) : (
        <>
          <div className="relative h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={78}
                  paddingAngle={2.5}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: unknown, name: unknown) => [
                    `${new Intl.NumberFormat('vi-VN').format(Number(val) || 0)} đ`,
                    String(name || ''),
                  ]}
                  contentStyle={{
                    borderRadius: '14px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#142348',
                    boxShadow: '0 10px 24px -6px rgba(18, 63, 199, 0.16)',
                    border: '1px solid #DCE7F9',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Total inside Donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-12">
              <p className="text-[10px] text-[#71809C] font-semibold">Tổng chi</p>
              <p className="text-[13px] sm:text-sm font-extrabold text-[#142348] font-tabular mt-0.5 truncate max-w-full">
                {formatCurrency(totalExpense)}
              </p>
            </div>
          </div>

          {/* Detailed Category Breakdown List */}
          <div className="space-y-2.5 pt-2.5 border-t border-[#EAF1FC]">
            {chartData.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-semibold text-[#142348] truncate">
                    {item.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-tabular">
                  <span className="font-bold text-[#142348]">
                    {formatCurrency(item.value)}
                  </span>
                  <span className="text-[11px] font-bold text-[#2457ED] bg-[#EAF3FF] border border-[#D4E6FF] px-2 py-0.5 rounded-lg min-w-[46px] text-center">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};
