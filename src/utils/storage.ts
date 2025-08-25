import AsyncStorage from '@react-native-async-storage/async-storage';

// 备份所有数据
export const backupData = async () => {
  try {
    const bills = await AsyncStorage.getItem('bills');
    const budget = await AsyncStorage.getItem('budget');
    const categories = await AsyncStorage.getItem('categories');
    
    const backup = {
      bills: bills ? JSON.parse(bills) : [],
      budget: budget ? JSON.parse(budget) : { monthlyLimit: 0 },
      categories: categories ? JSON.parse(categories) : [],
    };
    
    await AsyncStorage.setItem('backup', JSON.stringify(backup));
    return true;
  } catch (error) {
    console.error('Backup failed:', error);
    return false;
  }
};

// 恢复所有数据
export const restoreData = async () => {
  try {
    const backup = await AsyncStorage.getItem('backup');
    if (backup) {
      const data = JSON.parse(backup);
      await AsyncStorage.setItem('bills', JSON.stringify(data.bills));
      await AsyncStorage.setItem('budget', JSON.stringify(data.budget));
      await AsyncStorage.setItem('categories', JSON.stringify(data.categories));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Restore failed:', error);
    return false;
  }
};

// 清除所有数据
export const clearAllData = async () => {
  try {
    await AsyncStorage.removeItem('bills');
    await AsyncStorage.removeItem('budget');
    await AsyncStorage.removeItem('categories');
    return true;
  } catch (error) {
    console.error('Clear data failed:', error);
    return false;
  }
};