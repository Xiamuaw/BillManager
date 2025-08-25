import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addCategory, updateCategory, deleteCategory, saveCategories } from '../store/slices/categorySlice';
import { COLORS } from '../constants';
import { Category } from '../types';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'; // 使用 Expo 的图标库

const CategorySettingScreen = () => {
  const dispatch = useDispatch();
  const { items: categories } = useSelector((state: RootState) => state.categories);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'expense' | 'income' | 'both'>('expense');
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  
  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory: Category = {
        id: Date.now().toString(),
        name: newCategoryName.trim(),
        type: newCategoryType,
      };
      dispatch(addCategory(newCategory));
      dispatch(saveCategories([...categories, newCategory]) as any);
      setNewCategoryName('');
    }
  };
  
  const handleUpdateCategory = () => {
    if (editingCategory && newCategoryName.trim()) {
      const updatedCategory = {
        ...editingCategory,
        name: newCategoryName.trim(),
        type: newCategoryType,
      };
      dispatch(updateCategory({ id: editingCategory.id, updates: updatedCategory }));
      dispatch(saveCategories(
        categories.map(cat => cat.id === editingCategory.id ? updatedCategory : cat)
      ) as any);
      setEditingCategory(null);
      setNewCategoryName('');
    }
  };
  
  const handleDeleteCategory = (id: string) => {
    dispatch(deleteCategory(id));
    dispatch(saveCategories(categories.filter(cat => cat.id !== id)) as any);
  };
  
  const startEditing = (category: Category) => {
    setEditingCategory(category);
    setNewCategoryName(category.name);
    setNewCategoryType(category.type);
  };
  
  const cancelEditing = () => {
    setEditingCategory(null);
    setNewCategoryName('');
  };
  
  const renderCategoryItem = ({ item }: { item: Category }) => (
    <View style={styles.categoryItem}>
      <Text style={styles.categoryName}>{item.name}</Text>
      <Text style={[
        styles.categoryType, 
        item.type === 'expense' ? styles.expenseType : 
        item.type === 'income' ? styles.incomeType : styles.bothType
      ]}>
        {item.type === 'expense' ? '支出' : 
         item.type === 'income' ? '收入' : '收支'}
      </Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => startEditing(item)}>
          <MaterialIcons name="edit" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDeleteCategory(item.id)}>
          <MaterialIcons name="delete" size={24} color={COLORS.expense} />
        </TouchableOpacity>
      </View>
    </View>
  );
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>分类管理</Text>
      </View>
      
      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>
          {editingCategory ? '编辑分类' : '添加新分类'}
        </Text>
        
        <TextInput
          style={styles.input}
          value={newCategoryName}
          onChangeText={setNewCategoryName}
          placeholder="输入分类名称"
          placeholderTextColor="#999"
        />
        
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              newCategoryType === 'expense' && styles.typeButtonActive
            ]}
            onPress={() => setNewCategoryType('expense')}
          >
            <Text style={[
              styles.typeButtonText,
              newCategoryType === 'expense' && styles.typeButtonTextActive
            ]}>
              支出
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.typeButton,
              newCategoryType === 'income' && styles.typeButtonActive
            ]}
            onPress={() => setNewCategoryType('income')}
          >
            <Text style={[
              styles.typeButtonText,
              newCategoryType === 'income' && styles.typeButtonTextActive
            ]}>
              收入
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.typeButton,
              newCategoryType === 'both' && styles.typeButtonActive
            ]}
            onPress={() => setNewCategoryType('both')}
          >
            <Text style={[
              styles.typeButtonText,
              newCategoryType === 'both' && styles.typeButtonTextActive
            ]}>
              收支
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.buttonGroup}>
          {editingCategory && (
            <TouchableOpacity 
              style={[styles.actionButton, styles.cancelButton]}
              onPress={cancelEditing}
            >
              <Text style={styles.cancelButtonText}>取消</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.saveButton]}
            onPress={editingCategory ? handleUpdateCategory : handleAddCategory}
            disabled={!newCategoryName.trim()}
          >
            <Text style={styles.saveButtonText}>
              {editingCategory ? '更新分类' : '添加分类'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <Text style={styles.sectionTitle}>现有分类</Text>
      
      {categories.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>暂无分类，请添加新分类</Text>
        </View>
      ) : (
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContainer}
        />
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 15,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  typeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  typeButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  typeButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#e6f7ff',
  },
  typeButtonText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  typeButtonTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButtonText: {
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    fontSize: 16,
  },
  listContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  categoryName: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  categoryType: {
    width: 60,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
  expenseType: {
    backgroundColor: '#fff2f0',
    color: COLORS.expense,
  },
  incomeType: {
    backgroundColor: '#f6ffed',
    color: COLORS.income,
  },
  bothType: {
    backgroundColor: '#e6f7ff',
    color: COLORS.primary,
  },
  actions: {
    flexDirection: 'row',
    width: 80,
    justifyContent: 'space-between',
  },
  emptyContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});

export default CategorySettingScreen;