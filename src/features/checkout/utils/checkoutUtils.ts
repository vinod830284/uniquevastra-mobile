import { Address } from '../types';

export const generateOrderNumber = (): string => {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `UV${dateStr}${randomSuffix}`;
};

export const snapshotAddress = (address: Address): Address => {
  return JSON.parse(JSON.stringify(address));
};
