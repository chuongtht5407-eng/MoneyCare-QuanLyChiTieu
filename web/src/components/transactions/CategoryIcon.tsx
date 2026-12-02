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
  Tag,
} from 'lucide-react';

export const CategoryIcon: React.FC<{ iconName?: string; className?: string }> = ({
  iconName,
  className = 'w-[18px] h-[18px] stroke-[2]',
}) => {
  switch (iconName) {
    case 'utensils':
      return <Utensils className={className} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'receipt':
      return <Receipt className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'more-horizontal':
      return <MoreHorizontal className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'gift':
      return <Gift className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    case 'circle-dollar-sign':
      return <CircleDollarSign className={className} />;
    default:
      return <Tag className={className} />;
  }
};
