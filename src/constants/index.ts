// 支付方式常量
export const PAYMENT_METHODS = [
  '现金',
  '信用卡',
  '借记卡',
  '支付宝',
  '微信支付',
  '银行转账',
  '其他'
];

// 默认分类
export const DEFAULT_CATEGORIES = [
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

// 颜色常量
export const COLORS = {
  primary: '#007AFF',
  expense: '#FF3B30',
  income: '#34C759',
  background: '#F5F5F5',
  cardBackground: '#FFFFFF',
  textPrimary: '#333333',
  textSecondary: '#666666',
  border: '#DDDDDD',
  warning: '#FF9500',
  success: '#34C759',
};

// 图标常量
export const CATEGORY_ICONS = {
  '餐饮': 'restaurant',
  '交通': 'train',
  '购物': 'shopping-cart',
  '娱乐': 'game-controller',
  '住房': 'home',
  '医疗': 'medical',
  '工资': 'cash',
  '奖金': 'gift',
  '投资': 'trending-up',
  '其他': 'ellipsis-horizontal',
};