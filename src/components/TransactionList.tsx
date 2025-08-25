import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Bill, Category } from '../types';

interface TransactionListProps {
  transactions: Bill[];
  type: 'expense' | 'income';
  categories: Category[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, type, categories }) => {
  const [sortedTransactions, setSortedTransactions] = useState<Bill[]>([]);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // 排序和筛选逻辑
  useEffect(() => {
    let result = [...transactions];
    
    // 按类型筛选
    result = result.filter(t => t.type === type);
    
    // 按分类筛选
    if (selectedCategory !== 'all') {
      result = result.filter(t => t.category === selectedCategory);
    }
    
    // 按金额排序
    result.sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.amount - b.amount;
      } else {
        return b.amount - a.amount;
      }
    });
    
    setSortedTransactions(result);
  }, [transactions, sortOrder, selectedCategory, type]);
  
  // 切换排序顺序
  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };
  
  // 渲染列表项
  const renderItem = ({ item }: { item: Bill }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemLeft}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemCategory}>
          {categories.find(cat => cat.id === item.category)?.name || '未分类'}
        </Text>
      </View>
      <View style={styles.itemRight}>
        <Text style={[styles.itemAmount, type === 'expense' ? styles.expense : styles.income]}>
          {type === 'expense' ? '-' : '+'}¥{item.amount.toFixed(2)}
        </Text>
        <Text style={styles.itemMethod}>{item.paymentMethod}</Text>
      </View>
    </View>
  );
  
  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <TouchableOpacity style={styles.sortButton} onPress={toggleSortOrder}>
          <Text style={styles.sortButtonText}>
            按金额排序 {sortOrder === 'asc' ? '↑' : '↓'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCategory}
            style={styles.categoryPicker}
            onValueChange={(value) => setSelectedCategory(value)}
          >
            <Picker.Item label="所有分类" value="all" />
            {categories
              .filter(cat => cat.type === type || cat.type === 'both')
              .map(category => (
                <Picker.Item key={category.id} label={category.name} value={category.id} />
              ))
            }
          </Picker>
        </View>
      </View>
      
      <FlatList
        data={sortedTransactions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>没有{type === 'expense' ? '支出' : '收入'}记录</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
  },
  sortButton: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 8,
  },
  sortButtonText: {
    fontWeight: '500',
  },
  pickerContainer: {
    width: '50%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  categoryPicker: {
    height: 40,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemLeft: {
    flex: 1,
  },
  itemRight: {
    alignItems: 'flex-end',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 12,
    color: '#666',
  },
  itemAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  expense: {
    color: '#ff3b30',
  },
  income: {
    color: '#34c759',
  },
  itemMethod: {
    fontSize: 12,
    color: '#666',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
});

export default TransactionList;