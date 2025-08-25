import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import TransactionList from '../components/TransactionList';
import { RootState } from '../store';
import { COLORS } from '../constants';
import { loadCategories } from '../store/slices/categorySlice';

type ExpenseDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ExpenseDetail'>;

const ExpenseDetailScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<ExpenseDetailNavigationProp>();
  const bills = useSelector((state: RootState) => state.bills.items);
  const { items: categories } = useSelector((state: RootState) => state.categories);
  
  useEffect(() => {
    dispatch(loadCategories() as any);
  }, [dispatch]);
  
  // 筛选支出账单
  const expenseBills = bills.filter(bill => bill.type === 'expense');
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>支出详情</Text>
      
      {expenseBills.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>暂无支出记录</Text>
        </View>
      ) : (
        <TransactionList 
          transactions={expenseBills} 
          type="expense" 
          categories={categories} 
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default ExpenseDetailScreen;