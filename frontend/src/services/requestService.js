import api from './api';

export const requestService = {
  async create(payload) {
    const { data } = await api.post('/requests', payload);
    return data;
  },
  async getByReference(referenceNumber) {
    const encoded = encodeURIComponent(referenceNumber.trim());
    const { data } = await api.get(`/requests/reference/${encoded}`);
    return data;
  },
  async getMine(studentId) {
    const { data } = await api.get(`/students/${studentId}/requests`);
    return data;
  },
};
