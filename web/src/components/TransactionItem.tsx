import React from 'react';
import {
  Utensils,
  ShoppingBag,
  Car,
  Home,
  Sparkles,
  Receipt,
  HeartPulse,
  MoreHorizontal,
  Wallet,
  Gift,
  TrendingUp,
  CircleDollarSign,
} from 'lucide-react';
import { Transaction } from '../types/finance';
import { formatCurrency } from '../utils/finance';
import { formatTransactionSubtitle } from '../utils/transactionFormat';

interface TransactionItemProps {
  transaction: Transaction;
  subtitleMode?: 'recent' | 'grouped';
  variant?: 'row' | 'card';
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  subtitleMode = 'recent',
  variant = 'row',
}) => {
  const getCategoryIcon = (categoryId: string) => {
    const iconClass = 'w-[18px] h-[18px] stroke-[2.1]';
    switch (categoryId) {
      case 'food':
        return {
          icon: <Utensils className={iconClass} />,
          bg: 'bg-[#FFF0F1]',
          color: 'text-[#F04452]',
        };
      case 'shopping':
        return {
          icon: <ShoppingBag className={iconClass} />,
          bg: 'bg-[#FDF0F7]',
          color: 'text-[#DB4785]',
        };
      case 'transport':
        return {
          icon: <Car className={iconClass} />,
          bg: 'bg-[#EAF4FF]',
          color: 'text-[#2457ED]',
        };
      case 'rent':
        return {
          icon: <Home className={iconClass} />,
          bg: 'bg-[#FEF6E7]',
          color: 'text-[#D97706]',
        };
      case 'entertainment':
        return {
          icon: <Sparkles className={iconClass} />,
          bg: 'bg-[#F3F0FF]',
          color: 'text-[#7353E5]',
        };
      case 'bills':
        return {
          icon: <Receipt className={iconClass} />,
          bg: 'bg-[#FFF3EB]',
          color: 'text-[#EA580C]',
        };
      case 'health':
        return {
          icon: <HeartPulse className={iconClass} />,
          bg: 'bg-[#E6FAF2]',
          color: 'text-[#0BA877]',
        };
      case 'other_expense':
        return {
          icon: <MoreHorizontal className={iconClass} />,
          bg: 'bg-[#EEF2F9]',
          color: 'text-[#64748B]',
        };

      case 'salary':
        return {
          icon: <Wallet className={iconClass} />,
          bg: 'bg-[#E6FAF2]',
          color: 'text-[#0BA877]',
        };
      case 'bonus':
        return {
          icon: <Gift className={iconClass} />,
          bg: 'bg-[#FEF8E4]',
          color: 'text-[#D97706]',
        };
      case 'investment':
        return {
          icon: <TrendingUp className={iconClass} />,
          bg: 'bg-[#EAF3FF]',
          color: 'text-[#2457ED]',
        };
      case 'other_income':
        return {
          icon: <CircleDollarSign className={iconClass} />,
          bg: 'bg-[#F4F0FF]',
          color: 'text-[#7B4CE2]',
        };

      default:
        return {
          icon: <Wallet className={iconClass} />,
          bg: 'bg-[#EAF3FF]',
          color: 'text-[#2457ED]',
        };
    }
  };

  const styleConfig = getCategoryIcon(transaction.categoryId);
  const isExpense = transaction.type === 'expense';
  const subtitle = formatTransactionSubtitle(transaction, { mode: subtitleMode });

  const containerClass =
    variant === 'card'
      ? 'v3-card rounded-[20px] px-3.5 py-3 flex items-center justify-between gap-3 hover:brightness-[0.99] active:scale-[0.99] transition-all'
      : 'flex items-center justify-between gap-3 py-3 px-2.5 rounded-2xl hover:bg-[#F2F7FF] active:bg-[#EAF3FF] transition-colors';

  return (
    <div className={containerClass}>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div
          className={`w-10 h-10 rounded-[14px] ${styleConfig.bg} ${styleConfig.color} flex items-center justify-center shrink-0`}
        >
          {styleConfig.icon}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-[14px] font-bold text-[#142348] leading-snug truncate">
            {transaction.categoryName}
          </h4>
          {subtitle && (
            <p className="text-xs text-[#71809C] leading-snug mt-0.5 truncate font-tabular">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="text-right shrink-0 pl-1">
        <span
          className={`text-[14px] font-extrabold font-tabular tracking-[-0.01em] whitespace-nowrap ${
            isExpense ? 'text-[#F04452]' : 'text-[#0BA877]'
          }`}
        >
          {formatCurrency(isExpense ? -transaction.amount : transaction.amount, true)}
        </span>
      </div>
    </div>
  );
};
