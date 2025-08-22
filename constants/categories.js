export const CATEGORIES = {
  income: [
    { id: 'salary', name: 'Salary', icon: '💼', color: '#10B981' },
    { id: 'freelance', name: 'Freelance', icon: '💻', color: '#6366F1' },
    { id: 'business', name: 'Business', icon: '🏢', color: '#8B5CF6' },
    { id: 'investment', name: 'Investment', icon: '📈', color: '#EF4444' },
    { id: 'bonus', name: 'Bonus', icon: '🎁', color: '#F59E0B' },
    { id: 'rental', name: 'Rental Income', icon: '🏠', color: '#06B6D4' },
    { id: 'other_income', name: 'Other Income', icon: '💰', color: '#84CC16' },
  ],
  expense: [
    { id: 'groceries', name: 'Groceries', icon: '🛒', color: '#10B981' },
    { id: 'gym', name: 'Gym & Fitness', icon: '💪', color: '#EF4444' },
    { id: 'market', name: 'Market', icon: '🏪', color: '#F59E0B' },
    { id: 'academics', name: 'Education', icon: '📚', color: '#6366F1' },
    { id: 'transport', name: 'Transportation', icon: '🚗', color: '#8B5CF6' },
    { id: 'utilities', name: 'Utilities', icon: '⚡', color: '#06B6D4' },
    { id: 'healthcare', name: 'Healthcare', icon: '🏥', color: '#EC4899' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#F97316' },
    { id: 'dining', name: 'Dining Out', icon: '🍽️', color: '#84CC16' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#A855F7' },
    { id: 'travel', name: 'Travel', icon: '✈️', color: '#0EA5E9' },
    { id: 'insurance', name: 'Insurance', icon: '🛡️', color: '#64748B' },
    { id: 'rent', name: 'Rent', icon: '🏠', color: '#DC2626' },
    { id: 'subscriptions', name: 'Subscriptions', icon: '📱', color: '#7C3AED' },
    { id: 'other_expense', name: 'Other Expense', icon: '💸', color: '#6B7280' },
  ]
};

export const getCategoryById = (type, categoryId) => {
  const categories = CATEGORIES[type] || [];
  return categories.find(cat => cat.id === categoryId) || { 
    name: 'Unknown', 
    icon: '❓', 
    color: '#6B7280' 
  };
};