import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { loadBills } from '../store/slices/billSlice';
import { loadBudget } from '../store/slices/budgetSlice';
import Calendar from '../components/Calendar';
import { format, startOfMonth, endOfMonth } from 'date-fns';
import { RootState } from '../store';
import { COLORS } from '../constants';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { items: bills, status: billsStatus } = useSelector((state: RootState) => state.bills);
  const { monthlyLimit, status: budgetStatus } = useSelector((state: RootState) => state.budget);
  
  const currentDate = new Date();
  const currentMonth = format(currentDate, 'yyyy年MM月');
  
  useEffect(() => {
    dispatch(loadBills() as any);
    dispatch(loadBudget() as any);
  }, [dispatch]);
  
  // 计算本月总支出和总收入
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  const monthlyData = bills.reduce((acc, bill) => {
    const billDate = new Date(bill.date);
    if (billDate >= monthStart && billDate <= monthEnd) {
      if (bill.type === 'expense') {
        acc.expense += bill.amount;
      } else {
        acc.income += bill.amount;
      }
    }
    return acc;
  }, { expense: 0, income: 0 });
  
  const handleDatePress = (date: Date) => {
    navigation.navigate('BillDetail', { date });
  };
  
  const navigateToExpenseDetail = () => {
    navigation.navigate('ExpenseDetail');
  };
  
  const navigateToIncomeDetail = () => {
    navigation.navigate('IncomeDetail');
  };
  
  const navigateToBudgetSetting = () => {
    navigation.navigate('BudgetSetting');
  };
  
  const navigateToCategorySetting = () => {
    navigation.navigate('CategorySetting');
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.monthText}>{currentMonth}</Text>
        <Text style={styles.dateText}>{format(currentDate, 'yyyy-MM-dd')}</Text>
      </View>
      
      {billsStatus === 'loading' || budgetStatus === 'loading' ? (
        <View style={styles.loadingContainer}>
          <Text>加载中...</Text>
        </View>
      ) : (
        <>
          <Calendar 
            currentMonth={currentDate}
            onDatePress={handleDatePress}
            bills={bills}
            monthlyBudget={monthlyLimit}
          />
          
          <View style={styles.summaryContainer}>
            <TouchableOpacity 
              style={styles.summaryCard} 
              onPress={navigateToExpenseDetail}
            >
              <Text style={styles.summaryLabel}>本月支出</Text>
              <Text style={[styles.summaryAmount, styles.expense]}>
                ¥{monthlyData.expense.toFixed(2)}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.summaryCard} 
              onPress={navigateToIncomeDetail}
            >
              <Text style={styles.summaryLabel}>本月收入</Text>
              <Text style={[styles.summaryAmount, styles.income]}>
                ¥{monthlyData.income.toFixed(2)}
              </Text>
            </TouchableOpacity>
          </View>
          
          {monthlyLimit > 0 && monthlyData.expense > monthlyLimit && (
            <View style={styles.overBudgetAlert}>
              <Text style={styles.overBudgetText}>
                ⚠️ 本月已超支 ¥{(monthlyData.expense - monthlyLimit).toFixed(2)}
              </Text>
            </View>
          )}
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.budgetButton} 
              onPress={navigateToBudgetSetting}
            >
              <Text style={styles.budgetButtonText}>预算设置</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.categoryButton} 
              onPress={navigateToCategorySetting}
            >
              <Text style={styles.categoryButtonText}>分类管理</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  monthText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  dateText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 5,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 300,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  summaryCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  summaryAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  expense: {
    color: COLORS.expense,
  },
  income: {
    color: COLORS.income,
  },
  overBudgetAlert: {
    backgroundColor: '#fff2f0',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.expense,
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  overBudgetText: {
    color: COLORS.expense,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  budgetButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  categoryButton: {
    backgroundColor: COLORS.warning,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginLeft: 8,
  },
  budgetButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;