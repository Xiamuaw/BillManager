import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category } from '../../types';

export const loadCategories = createAsyncThunk(
  'categories/loadCategories',
  async () => {
    try {
      const storedCategories = await AsyncStorage.getItem('categories');
      if (storedCategories) {
        return JSON.parse(storedCategories);
      }
      // 默认分类
      return [
        { id: '1', name: '餐饮', type: 'expense' },
        { id: '2', name: '交通', type: 'expense' },
        { id: '3', name: '购物', type: 'expense' },
        { id: '4', name: '娱乐', type: 'expense' },
        { id: '5', name: '住房', type: 'expense' },
        { id: '6', name: '医疗', type: 'expense' },
        { id: '7', name: '工资', type: 'income' },
        { id: '8', name: '奖金', type: 'income' },
        { id: '9', name: '投资', type: 'income' },
        { id: '10', name: '其他', type: 'both' },
      ];
    } catch (error) {
      throw new Error('Failed to load categories');
    }
  }
);

export const saveCategories = createAsyncThunk(
  'categories/saveCategories',
  async (categories: Category[]) => {
    try {
      await AsyncStorage.setItem('categories', JSON.stringify(categories));
      return categories;
    } catch (error) {
      throw new Error('Failed to save categories');
    }
  }
);

const categorySlice = createSlice({
  name: 'categories',
  initialState: {
    items: [] as Category[],
    status: 'idle' as 'idle' | 'loading' | 'succeeded' | 'failed',
    error: null as string | null,
  },
  reducers: {
    addCategory: (state, action: PayloadAction<Category>) => {
      state.items.push(action.payload);
    },
    updateCategory: (state, action: PayloadAction<{ id: string; updates: Partial<Category> }>) => {
      const { id, updates } = action.payload;
      const existingCategory = state.items.find(category => category.id === id);
      if (existingCategory) {
        Object.assign(existingCategory, updates);
      }
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.items = state.items.filter(category => category.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Unknown error';
      })
      .addCase(saveCategories.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export const { addCategory, updateCategory, deleteCategory } = categorySlice.actions;
export default categorySlice.reducer;