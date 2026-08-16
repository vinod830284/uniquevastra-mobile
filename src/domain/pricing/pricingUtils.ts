export const formatCurrency = (amount: number): string => {
  const rounded = Math.max(0, Math.round(amount));
  return `₹${rounded.toLocaleString('en-IN')}`;
};

export const roundMoney = (amount: number): number => {
  return Math.max(0, Math.round(amount));
};
