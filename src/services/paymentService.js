import api from './api.js';

export const paymentService = {
  getConfig: () => api.get('/payment/config'),
  createIntent: (data) => api.post('/payment/create-intent', data),
  verify: (data) => api.post('/payment/verify', data),
};
