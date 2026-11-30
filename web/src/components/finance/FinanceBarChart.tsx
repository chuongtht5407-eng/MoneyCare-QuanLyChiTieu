import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { EmptyState } from '../common/EmptyState';

export interface BarChartDataPoint {
  month: string;
  income: number;
  expense: number;
}

interface FinanceBarChartProps {
  data: BarChartDataPoint[];
}

export const FinanceBarChart: React.FC<FinanceBarChartProps> = ({ data }) => {
  const hasAnyData = data.some((d) => d.income > 0 || d.expense > 0);

  const formatYAxis = (value: number) => {
    if (value >= 1_000_000) {
      const m = value / 1_000_000;
      return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
    }
    if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
    return `${value}`;
  };

  return (
    <section
      aria-label="Biểu đồ thu chi"
      className="fintech-card rounded-[22px] p-4 space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-bold text-[#142348] tracking-[-0.01em]">
          Biểu đồ thu chi
        </h3>
        <div className="flex items-center gap-3 text-[11px] font-semibold">
          <div className="flex items-center gap-1.5 text-[#71809C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0BA877]" />
            <span>Thu nhập</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#71809C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F04452]" />
            <span>Chi tiêu</span>
          </div>
        </div>
      </div>

      {!hasAnyData ? (
        <EmptyState
          title="Chưa có dữ liệu biểu đồ"
          description="Khi bạn ghi nhận thu nhập hoặc chi tiêu trong kỳ này, biểu đồ sẽ tự động hiển thị."
          icon={<BarChart3 className="w-5 h-5 stroke-[2]" />}
        />
      ) : (
        <div className="h-52 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 6, left: -18, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5EEFA"
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#71809C', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={formatYAxis}
                tick={{ fontSize: 10, fill: '#71809C', fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: '#EAF3FF' }}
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
              <Bar
                dataKey="income"
                fill="#0BA877"
                radius={[6, 6, 0, 0]}
                barSize={10}
                name="Thu nhập"
              />
              <Bar
                dataKey="expense"
                fill="#F04452"
                radius={[6, 6, 0, 0]}
                barSize={10}
                name="Chi tiêu"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
};
