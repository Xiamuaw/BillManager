import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const loadBudget = createAsyncThunk(
  'budget/loadBudget',
  async () => {
    try {
      const storedBudget = await AsyncStorage.getItem('budget');
      return storedBudget ? JSON.parse(storedBudget) : { monthlyLimit: 0 };
    } catch (error) {
      throw new Error('Failed to load budget');
    }
  }
);

export const saveBudget = createAsyncThunk(
  'budget/saveBudget',
  async (budget: { monthlyLimit: number }) => {
    try {
      await AsyncStorage.setItem('budget', JSON.stringify(budget));
      return budget;
    } catch (error) {
      throw new Error('Failed to save budget');
    }
  }
);

const budgetSlice = createSlice({
  name: 'budget',
  initialState: {
    monthlyLimit: 0,
    status: 'idle' as 'idle' | 'loading' | 'succeeded' | 'failed',
    error: null as string | null,
  },
  reducers: {
    setMonthlyLimit: (state, action: PayloadAction<number>) => {
      state.monthlyLimit = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadBudget.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadBudget.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.monthlyLimit = action.payload.monthlyLimit;
      })
      .addCase(loadBudget.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Unknown error';
      })
      .addCase(saveBudget.fulfilled, (state, action) => {
        state.monthlyLimit = action.payload.monthlyLimit;
      });
  }
});

export const { setMonthlyLimit } = budgetSlice.actions;
export default budgetSlice.reducer;