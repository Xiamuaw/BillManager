import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { addBill, updateBill, deleteBill, saveBills } from '../store/slices/billSlice';
import BillTable from '../components/BillTable';
import { format } from 'date-fns';
import { RootState } from '../store';

type BillDetailScreenRouteProp = RouteProp<RootStackParamList, 'BillDetail'>;

const BillDetailScreen = () => {
  const dispatch = useDispatch();
  const route = useRoute<BillDetailScreenRouteProp>();
  const { date } = route.params;
  
  const bills = useSelector((state: RootState) => state.bills.items);
  const categories = useSelector((state: RootState) => state.categories.items);
  const paymentMethods = ['现金', '信用卡', '借记卡', '支付宝', '微信支付'];
  
  const [dateBills, setDateBills] = useState(() => {
    return bills.filter(bill => {
      const billDate = new Date(bill.date);
      return billDate.toDateString() === date.toDateString();
    });
  });
  
  useEffect(() => {
    // 当Redux中的账单更新时，更新本地状态
    const filteredBills = bills.filter(bill => {
      const billDate = new Date(bill.date);
      return billDate.toDateString() === date.toDateString();
    });
    setDateBills(filteredBills);
  }, [bills, date]);
  
  const handleSaveBills = (updatedBills: any[]) => {
    // 删除原有日期的所有账单
    const otherBills = bills.filter(bill => {
      const billDate = new Date(bill.date);
      return billDate.toDateString() !== date.toDateString();
    });
    
    // 添加更新后的账单
    const newBills = updatedBills.map(bill => ({
      ...bill,
      date: date.toISOString(),
      amount: parseFloat(bill.amount) || 0,
    }));
    
    const allBills = [...otherBills, ...newBills];
    dispatch(saveBills(allBills) as any);
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{format(date, 'yyyy年MM月dd日')}账单</Text>
      </View>
      
      <BillTable
        initialBills={dateBills}
        categories={categories}
        paymentMethods={paymentMethods}
        onSave={handleSaveBills}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default BillDetailScreen;