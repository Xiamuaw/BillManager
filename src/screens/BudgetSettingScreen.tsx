import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '../store';
import { setMonthlyLimit, saveBudget } from '../store/slices/budgetSlice';
import { COLORS } from '../constants';

const BudgetSettingScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { monthlyLimit } = useSelector((state: RootState) => state.budget);
  const [budget, setBudget] = useState<string>(monthlyLimit.toString());
  
  const handleSaveBudget = () => {
    const budgetValue = parseFloat(budget) || 0;
    dispatch(setMonthlyLimit(budgetValue));
    dispatch(saveBudget({ monthlyLimit: budgetValue }) as any);
    navigation.goBack();
  };
  
  const validateBudget = (text: string) => {
    // 只允许数字和一个小数点，且小数点后最多两位
    const cleaned = text.replace(/[^0-9.]/g, '');
    const split = cleaned.split('.');
    if (split.length > 2) {
      return split[0] + '.' + split[1];
    }
    if (split.length === 2 && split[1].length > 2) {
      return split[0] + '.' + split[1].substring(0, 2);
    }
    return cleaned;
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>预算设置</Text>
      </View>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>每月预算金额</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.currencySymbol}>¥</Text>
          <TextInput
            style={styles.input}
            value={budget}
            onChangeText={(text) => setBudget(validateBudget(text))}
            keyboardType="numeric"
            placeholder="输入预算金额"
            placeholderTextColor="#999"
          />
        </View>
      </View>
      
      <View style={styles.tipsContainer}>
        <Text style={styles.tipTitle}>预算设置建议</Text>
        <Text style={styles.tipText}>• 根据您的收入和支出情况合理设置预算</Text>
        <Text style={styles.tipText}>• 预算金额应覆盖所有必要支出</Text>
        <Text style={styles.tipText}>• 留出一定的空间用于意外支出</Text>
        <Text style={styles.tipText}>• 定期检查预算执行情况并调整</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.saveButton} 
        onPress={handleSaveBudget}
      >
        <Text style={styles.saveButtonText}>保存预算</Text>
      </TouchableOpacity>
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
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  inputContainer: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    height: '100%',
  },
  tipsContainer: {
    backgroundColor: '#f0f9ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 30,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  tipText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default BudgetSettingScreen;