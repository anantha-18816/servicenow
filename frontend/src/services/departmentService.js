import api from './api';

export const departmentService = {
  async list() {
    const { data } = await api.get('/departments');
    return data;
  },
};
