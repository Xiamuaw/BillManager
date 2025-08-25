import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bill } from '../../types';
import { format } from 'date-fns';

export const loadBills = createAsyncThunk(
  'bills/loadBills',
  async () => {
    try {
      const storedBills = await AsyncStorage.getItem('bills');
      return storedBills ? JSON.parse(storedBills) : [];
    } catch (error) {
      throw new Error('Failed to load bills');
    }
  }
);

export const saveBills = createAsyncThunk(
  'bills/saveBills',
  async (bills: Bill[]) => {
    try {
      await AsyncStorage.setItem('bills', JSON.stringify(bills));
      return bills;
    } catch (error) {
      throw new Error('Failed to save bills');
    }
  }
);

const billSlice = createSlice({
  name: 'bills',
  initialState: {
    items: [] as Bill[],
    status: 'idle' as 'idle' | 'loading' | 'succeeded' | 'failed',
    error: null as string | null,
  },
  reducers: {
    addBill: (state, action: PayloadAction<Bill>) => {
      state.items.push(action.payload);
    },
    updateBill: (state, action: PayloadAction<{ id: string; updates: Partial<Bill> }>) => {
      const { id, updates } = action.payload;
      const existingBill = state.items.find(bill => bill.id === id);
      if (existingBill) {
        Object.assign(existingBill, updates);
      }
    },
    deleteBill: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.items = state.items.filter(bill => bill.id !== id);
    },
    clearBills: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadBills.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadBills.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.map((bill: any) => ({
          ...bill,
          date: new Date(bill.date)
        }));
      })
      .addCase(loadBills.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Unknown error';
      })
      .addCase(saveBills.fulfilled, (state, action) => {
        // 数据已保存，无需更新状态
      });
  }
});

export const { addBill, updateBill, deleteBill, clearBills } = billSlice.actions;
export default billSlice.reducer;