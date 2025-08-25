import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { loadBills, saveBills } from '../store/slices/billSlice';
import { loadBudget, saveBudget } from '../store/slices/budgetSlice';
import { loadCategories, saveCategories } from '../store/slices/categorySlice';

// 使用账单数据的钩子
export const useBills = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: bills, status, error } = useSelector((state: RootState) => state.bills);
  
  useEffect(() => {
    dispatch(loadBills());
  }, [dispatch]);
  
  const saveBillsData = () => {
    dispatch(saveBills(bills));
  };
  
  return { bills, status, error, saveBillsData };
};

// 使用预算数据的钩子
export const useBudget = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { monthlyLimit, status, error } = useSelector((state: RootState) => state.budget);
  
  useEffect(() => {
    dispatch(loadBudget());
  }, [dispatch]);
  
  const setMonthlyLimit = (limit: number) => {
    dispatch(saveBudget({ monthlyLimit: limit }));
  };
  
  return { monthlyLimit, status, error, setMonthlyLimit };
};

// 使用分类数据的钩子
export const useCategories = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: categories, status, error } = useSelector((state: RootState) => state.categories);
  
  useEffect(() => {
    dispatch(loadCategories());
  }, [dispatch]);
  
  const saveCategoriesData = () => {
    dispatch(saveCategories(categories));
  };
  
  return { categories, status, error, saveCategoriesData };
};

// 使用月度数据的钩子
export const useMonthlyData = () => {
  const { bills } = useBills();
  const { monthlyLimit } = useBudget();
  
  const monthlyExpense = bills
    .filter(bill => {
      const billDate = new Date(bill.date);
      const now = new Date();
      return billDate.getMonth() === now.getMonth() && 
             billDate.getFullYear() === now.getFullYear() &&
             bill.type === 'expense';
    })
    .reduce((sum, bill) => sum + bill.amount, 0);
  
  const monthlyIncome = bills
    .filter(bill => {
      const billDate = new Date(bill.date);
      const now = new Date();
      return billDate.getMonth() === now.getMonth() && 
             billDate.getFullYear() === now.getFullYear() &&
             bill.type === 'income';
    })
    .reduce((sum, bill) => sum + bill.amount, 0);
  
  const isOverBudget = monthlyExpense > monthlyLimit;
  const overBudgetAmount = isOverBudget ? monthlyExpense - monthlyLimit : 0;
  
  return {
    monthlyExpense,
    monthlyIncome,
    monthlyBudget: monthlyLimit,
    isOverBudget,
    overBudgetAmount
  };
};

// 使用分类统计的钩子
export const useCategoryStats = () => {
  const { bills } = useBills();
  const { categories } = useCategories();
  
  const categoryStats = categories
    .filter(cat => cat.type === 'expense' || cat.type === 'both')
    .map(category => {
      const amount = bills
        .filter(bill => bill.category === category.id && bill.type === 'expense')
        .reduce((sum, bill) => sum + bill.amount, 0);
      
      return {
        ...category,
        amount
      };
    });
  
  const totalExpense = categoryStats.reduce((sum, cat) => sum + cat.amount, 0);
  
  const categoryStatsWithPercentage = categoryStats.map(cat => ({
    ...cat,
    percentage: totalExpense > 0 ? (cat.amount / totalExpense) * 100 : 0
  }));
  
  return categoryStatsWithPercentage;
};