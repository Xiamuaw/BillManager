import { Bill } from '../types';
import { startOfMonth, endOfMonth, isSameDay, getDaysInMonth } from 'date-fns';

// 计算某一天的支出总额
export const calculateDailyExpense = (date: Date, bills: Bill[]) => {
  return bills
    .filter(bill => isSameDay(new Date(bill.date), date) && bill.type === 'expense')
    .reduce((sum, bill) => sum + bill.amount, 0);
};

// 计算某一天的收入总额
export const calculateDailyIncome = (date: Date, bills: Bill[]) => {
  return bills
    .filter(bill => isSameDay(new Date(bill.date), date) && bill.type === 'income')
    .reduce((sum, bill) => sum + bill.amount, 0);
};

// 计算本月支出总额
export const calculateMonthlyExpense = (bills: Bill[]) => {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  
  return bills
    .filter(bill => {
      const billDate = new Date(bill.date);
      return billDate >= monthStart && billDate <= monthEnd && bill.type === 'expense';
    })
    .reduce((sum, bill) => sum + bill.amount, 0);
};

// 计算本月收入总额
export const calculateMonthlyIncome = (bills: Bill[]) => {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);
  
  return bills
    .filter(bill => {
      const billDate = new Date(bill.date);
      return billDate >= monthStart && billDate <= monthEnd && bill.type === 'income';
    })
    .reduce((sum, bill) => sum + bill.amount, 0);
};

// 计算每日预算
export const calculateDailyBudget = (monthlyBudget: number, currentDate: Date) => {
  const daysInMonth = getDaysInMonth(currentDate);
  return monthlyBudget / daysInMonth;
};

// 计算分类支出
export const calculateCategoryExpenses = (bills: Bill[], categories: any[]) => {
  const categoryMap = new Map();
  
  // 初始化分类
  categories.forEach(category => {
    if (category.type === 'expense' || category.type === 'both') {
      categoryMap.set(category.id, {
        name: category.name,
        amount: 0,
        percentage: 0
      });
    }
  });
  
  // 计算每个分类的支出总额
  bills.forEach(bill => {
    if (bill.type === 'expense' && categoryMap.has(bill.category)) {
      const category = categoryMap.get(bill.category);
      category.amount += bill.amount;
      categoryMap.set(bill.category, category);
    }
  });
  
  // 计算总支出
  const totalExpense = Array.from(categoryMap.values()).reduce((sum, category) => sum + category.amount, 0);
  
  // 计算每个分类的百分比
  categoryMap.forEach((category, key) => {
    category.percentage = totalExpense > 0 ? (category.amount / totalExpense) * 100 : 0;
    categoryMap.set(key, category);
  });
  
  return Array.from(categoryMap.values());
};