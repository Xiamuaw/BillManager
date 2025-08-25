import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { 
  getDaysInMonth, 
  startOfMonth, 
  getDay, 
  format, 
  isSameDay,
  addDays,
  eachDayOfInterval,
  endOfMonth
} from 'date-fns';
import { Bill } from '../types';
import { COLORS } from '../constants';

interface CalendarProps {
  currentMonth: Date;
  onDatePress: (date: Date) => void;
  bills: Bill[];
  monthlyBudget: number;
}

const Calendar: React.FC<CalendarProps> = ({ 
  currentMonth, 
  onDatePress, 
  bills, 
  monthlyBudget 
}) => {
  const { width } = useWindowDimensions();
  const dayWidth = (width - 32) / 7; // 减去左右padding
  
  // 获取当月所有日期
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // 计算某天的总支出
  const getDayExpense = (date: Date) => {
    return bills
      .filter(bill => isSameDay(new Date(bill.date), date) && bill.type === 'expense')
      .reduce((sum, bill) => sum + bill.amount, 0);
  };
  
  // 检查是否超支
  const isOverBudget = (date: Date) => {
    const dailyExpense = getDayExpense(date);
    const daysInMonth = getDaysInMonth(currentMonth);
    return dailyExpense > (monthlyBudget / daysInMonth);
  };
  
  // 渲染日历单元格
  const renderDay = (date: Date) => {
    const day = date.getDate();
    const dailyExpense = getDayExpense(date);
    const overBudget = isOverBudget(date);
    
    return (
      <TouchableOpacity
        key={date.toString()}
        style={[
          styles.dayButton, 
          { width: dayWidth, height: dayWidth },
          overBudget && styles.overBudgetDay
        ]}
        onPress={() => onDatePress(date)}
      >
        <Text style={[styles.dayText, overBudget && styles.overBudgetText]}>
          {day}
        </Text>
        {dailyExpense > 0 && (
          <Text style={styles.expenseText}>
            ¥{dailyExpense.toFixed(0)}
          </Text>
        )}
      </TouchableOpacity>
    );
  };
  
  // 生成日历网格
  const renderCalendarDays = () => {
    const days = [];
    
    // 获取当月第一天是星期几（0为周日，6为周六）
    const firstDayOfWeek = getDay(monthStart);
    
    // 填充月初空白
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <View 
          key={`empty-${i}`} 
          style={[styles.emptyDay, { width: dayWidth, height: dayWidth }]} 
        />
      );
    }
    
    // 填充当月日期
    monthDays.forEach(date => {
      days.push(renderDay(date));
    });
    
    // 计算月末需要填充的空白格子数量
    const totalCells = days.length;
    const remainingCells = 7 - (totalCells % 7);
    
    // 如果最后一行不满7个，填充空白格子
    if (remainingCells < 7) {
      for (let i = 0; i < remainingCells; i++) {
        days.push(
          <View 
            key={`end-empty-${i}`} 
            style={[styles.emptyDay, { width: dayWidth, height: dayWidth }]} 
          />
        );
      }
    }
    
    return days;
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.weekdays}>
        {['日', '一', '二', '三', '四', '五', '六'].map(weekday => (
          <Text 
            key={weekday} 
            style={[styles.weekdayText, { width: dayWidth }]}
          >
            {weekday}
          </Text>
        ))}
      </View>
      <View style={styles.daysGrid}>
        {renderCalendarDays()}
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
  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  weekdayText: {
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayButton: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
  },
  overBudgetDay: {
    backgroundColor: '#fff2f0',
  },
  emptyDay: {
    margin: 2,
  },
  dayText: {
    fontSize: 16,
    fontWeight: '500',
  },
  overBudgetText: {
    color: COLORS.expense,
    fontWeight: 'bold',
  },
  expenseText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default Calendar;