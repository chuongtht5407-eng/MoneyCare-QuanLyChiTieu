export type TransactionType = 'income' | 'expense';

export interface TransactionLocation {
  lat: number;
  lng: number;
  label: string;
  googleMapsUrl: string;
}

export interface TransactionMediaRecord {
  compoundKey: string;
  uid: string;
  transactionId: string;
  fullDataUrl?: string;
  thumbnailDataUrl?: string;
  location?: TransactionLocation | null;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  userId?: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  categoryName: string;
  date: string; // YYYY-MM-DD
  formattedTime: string; // e.g. "Hôm nay, 12:30"
  note?: string;
  hasReceiptPhoto?: boolean;
  locationLabel?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpense: number;
  currentBalance: number;
  budgetLimit: number;
  budgetSpent: number;
  budgetUsagePercentage: number;
}
