/**
 * 常量配置
 */

// 菜系选项
export const CUISINES = [
  { value: '', label: '不限' },
  { value: '中餐', label: '中餐' },
  { value: '川菜', label: '川菜' },
  { value: '粤菜', label: '粤菜' },
  { value: '湘菜', label: '湘菜' },
  { value: '鲁菜', label: '鲁菜' },
  { value: '苏菜', label: '苏菜' },
  { value: '浙菜', label: '浙菜' },
  { value: '闽菜', label: '闽菜' },
  { value: '徽菜', label: '徽菜' },
  { value: '西餐', label: '西餐' },
  { value: '日料', label: '日料' },
  { value: '韩餐', label: '韩餐' },
  { value: '东南亚', label: '东南亚' },
];

// 难度选项
export const DIFFICULTIES = [
  { value: '', label: '不限' },
  { value: '简单', label: '简单' },
  { value: '中等', label: '中等' },
  { value: '困难', label: '困难' },
];

// 烹饪时间选项
export const COOKING_TIMES = [
  { value: '', label: '不限' },
  { value: '15分钟内', label: '15分钟内' },
  { value: '30分钟内', label: '30分钟内' },
  { value: '1小时内', label: '1小时内' },
  { value: '1小时以上', label: '1小时以上' },
];

// 饮食限制选项
export const DIETARY_RESTRICTIONS = [
  { value: '', label: '无' },
  { value: '素食', label: '素食' },
  { value: '无麸质', label: '无麸质' },
  { value: '低糖', label: '低糖' },
  { value: '低脂', label: '低脂' },
  { value: '高蛋白', label: '高蛋白' },
];

// 常见食材建议
export const COMMON_INGREDIENTS = [
  '鸡蛋', '西红柿', '土豆', '胡萝卜', '洋葱',
  '大蒜', '生姜', '鸡肉', '猪肉', '牛肉',
  '鱼', '虾', '豆腐', '青菜', '白菜',
  '米饭', '面条', '面粉', '玉米', '蘑菇',
];
