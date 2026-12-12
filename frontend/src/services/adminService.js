import api from './api';

function cleanParams(params = {}) {
  const out = {};
  if (params.status) out.status = params.status;
  if (params.category) out.category = params.category;
  return out;
}

export const adminService = {
  async getSummary() {
    const { data } = await api.get('/admin/dashboard/summary');
    return data;
  },
  async getCategories() {
    const { data } = await api.get('/admin/dashboard/categories');
    return data;
  },
  async getPriorities() {
    const { data } = await api.get('/admin/dashboard/priorities');
    return data;
  },
  async getDepartments() {
    const { data } = await api.get('/admin/dashboard/departments');
    return data;
  },
  async getAnalytics() {
    const [summary, categories, priorities, departments] = await Promise.all([
      this.getSummary(),
      this.getCategories(),
      this.getPriorities(),
      this.getDepartments(),
    ]);
    return { summary, categories, priorities, departments };
  },
  async listRequests(params = {}) {
    const { data } = await api.get('/staff/requests', { params: cleanParams(params) });
    return data;
  },
  async getRequest(id) {
    const { data } = await api.get(`/requests/${id}`);
    return data;
  },
};
