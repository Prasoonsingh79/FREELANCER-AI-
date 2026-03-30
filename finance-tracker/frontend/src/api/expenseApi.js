import api from './axios';

export const getExpenses = async () => {
  const response = await api.get('/expenses/');
  return response.data;
};

export const addExpense = async (data) => {
  const response = await api.post('/expenses/', data);
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await api.get('/analytics/dashboard/');
  return response.data;
};

export const scanReceipt = async (file) => {
  const formData = new FormData();
  formData.append('receipt', file);
  const response = await api.post('/expenses/scan/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};
