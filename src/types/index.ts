// /types/index.ts
export interface Bill {
  id: string;
  date: Date;
  name: string;
  category: string;
  amount: number;
  paymentMethod: string;
  type: 'expense' | 'income';
}

export interface Category {
  id: string;
  name: string;
  type: 'expense' | 'income' | 'both';
}

export interface Budget {
  monthlyLimit: number;
}

export type RootStackParamList = {
  Home: undefined;
  BillDetail: { date: Date };
  ExpenseDetail: undefined;
  IncomeDetail: undefined;
  BudgetSetting: undefined;
  CategorySetting: undefined;
};

export interface CategoryStat extends Category {
  amount: number;
  percentage: number;
}