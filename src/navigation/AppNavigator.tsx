import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import BillDetailScreen from '../screens/BillDetailScreen';
import ExpenseDetailScreen from '../screens/ExpenseDetailScreen';
import IncomeDetailScreen from '../screens/IncomeDetailScreen';
import BudgetSettingScreen from '../screens/BudgetSettingScreen';
import CategorySettingScreen from '../screens/CategorySettingScreen';
import { RootStackParamList } from '../types';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: '月度账单' }} 
        />
        <Stack.Screen 
          name="BillDetail" 
          component={BillDetailScreen} 
          options={{ title: '账单详情' }} 
        />
        <Stack.Screen 
          name="ExpenseDetail" 
          component={ExpenseDetailScreen} 
          options={{ title: '支出详情' }} 
        />
        <Stack.Screen 
          name="IncomeDetail" 
          component={IncomeDetailScreen} 
          options={{ title: '收入详情' }} 
        />
        <Stack.Screen 
          name="BudgetSetting" 
          component={BudgetSettingScreen} 
          options={{ title: '预算设置' }} 
        />
        <Stack.Screen 
          name="CategorySetting" 
          component={CategorySettingScreen} 
          options={{ title: '分类管理' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;