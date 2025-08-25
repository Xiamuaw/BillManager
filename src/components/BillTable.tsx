import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { RadioButton } from 'react-native-paper';
import { Category } from '../types';

interface BillTableProps {
  initialBills: any[];
  categories: Category[];
  paymentMethods: string[];
  onSave: (bills: any[]) => void;
}

const BillTable: React.FC<BillTableProps> = ({ 
  initialBills, 
  categories, 
  paymentMethods, 
  onSave 
}) => {
  const [bills, setBills] = useState(initialBills.length > 0 
    ? initialBills 
    : [{
        id: Date.now().toString(),
        name: '',
        category: '',
        amount: '',
        paymentMethod: '',
        type: 'expense'
      }]
  );
  
  const validateAmount = (text: string) => {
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
  
  const addRow = () => {
    const newBill = {
      id: Date.now().toString(),
      name: '',
      category: '',
      amount: '',
      paymentMethod: '',
      type: 'expense'
    };
    setBills([...bills, newBill]);
  };
  
  const updateBill = (id: string, field: string, value: string) => {
    const updatedBills = bills.map(bill => {
      if (bill.id === id) {
        if (field === 'amount') {
          return { ...bill, [field]: validateAmount(value) };
        }
        return { ...bill, [field]: value };
      }
      return bill;
    });
    
    setBills(updatedBills);
    
    // 过滤掉空行并实时保存
    const nonEmptyBills = updatedBills.filter(bill => bill.name || bill.amount);
    onSave(nonEmptyBills);
  };
  
  const calculateTotals = () => {
    return bills.reduce((totals, bill) => {
      const amount = parseFloat(bill.amount) || 0;
      if (bill.type === 'expense') {
        totals.expense += amount;
      } else {
        totals.income += amount;
      }
      return totals;
    }, { expense: 0, income: 0 });
  };
  
  const totals = calculateTotals();
  
  const renderBillRow = ({ item }: { item: any }) => (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="项目名"
        value={item.name}
        onChangeText={(value) => updateBill(item.id, 'name', value)}
      />
      
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={item.category}
          style={styles.picker}
          onValueChange={(value) => updateBill(item.id, 'category', value)}
        >
          <Picker.Item label="选择分类" value="" />
          {categories
            .filter(cat => cat.type === 'both' || cat.type === item.type)
            .map(category => (
              <Picker.Item key={category.id} label={category.name} value={category.id} />
            ))
          }
        </Picker>
      </View>
      
      <TextInput
        style={styles.input}
        placeholder="金额"
        value={item.amount}
        keyboardType="numeric"
        onChangeText={(value) => updateBill(item.id, 'amount', value)}
      />
      
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={item.paymentMethod}
          style={styles.picker}
          onValueChange={(value) => updateBill(item.id, 'paymentMethod', value)}
        >
          <Picker.Item label="支付方式" value="" />
          {paymentMethods.map(method => (
            <Picker.Item key={method} label={method} value={method} />
          ))}
        </Picker>
      </View>
      
      <View style={styles.radioGroup}>
        <View style={styles.radioItem}>
          <RadioButton
            value="expense"
            status={item.type === 'expense' ? 'checked' : 'unchecked'}
            onPress={() => updateBill(item.id, 'type', 'expense')}
          />
          <Text>支出</Text>
        </View>
        <View style={styles.radioItem}>
          <RadioButton
            value="income"
            status={item.type === 'income' ? 'checked' : 'unchecked'}
            onPress={() => updateBill(item.id, 'type', 'income')}
          />
          <Text>收入</Text>
        </View>
      </View>
    </View>
  );
  
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>项目名</Text>
        <Text style={styles.headerText}>分类</Text>
        <Text style={styles.headerText}>金额</Text>
        <Text style={styles.headerText}>支付方式</Text>
        <Text style={styles.headerText}>类型</Text>
      </View>
      
      <FlatList
        data={bills}
        renderItem={renderBillRow}
        keyExtractor={item => item.id}
        scrollEnabled={false}
      />
      
      <TouchableOpacity style={styles.addButton} onPress={addRow}>
        <Text style={styles.addButtonText}>+ 添加项目</Text>
      </TouchableOpacity>
      
      <View style={styles.totalsContainer}>
        <Text style={styles.totalText}>总支出: ¥{totals.expense.toFixed(2)}</Text>
        <Text style={styles.totalText}>总收入: ¥{totals.income.toFixed(2)}</Text>
        <Text style={styles.balanceText}>
          余额: ¥{(totals.income - totals.expense).toFixed(2)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: '#666',
    flex: 1,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    padding: 5,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    marginHorizontal: 2,
    fontSize: 12,
  },
  pickerContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    marginHorizontal: 2,
    justifyContent: 'center',
  },
  picker: {
    height: 40,
  },
  radioGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  totalsContainer: {
    marginTop: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  totalText: {
    fontSize: 16,
    marginBottom: 5,
  },
  balanceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default BillTable;