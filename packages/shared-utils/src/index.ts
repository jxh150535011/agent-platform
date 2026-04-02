export const formatDate = (date: Date): string => {
  return date.toISOString();
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

// 在浏览器或Node.js环境中获取API_HOST
export const API_HOST = typeof process !== 'undefined' && process.env?.API_HOST || (typeof window !== 'undefined' && window.env?.API_HOST) || 'http://localhost:3000';

export * from './business-logic';