import { configureStore } from '@reduxjs/toolkit';
import billReducer from './slices/billSlice';
import budgetReducer from './slices/budgetSlice';
import categoryReducer from './slices/categorySlice';

const store = configureStore({
  reducer: {
    bills: billReducer,
    budget: budgetReducer,
    categories: categoryReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: {
      // 忽略这些字段的序列化检查
      ignoredPaths: ['bills.items.date'],
      ignoredActions: ['bills/addBill', 'bills/updateBill'],
    }
  }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;