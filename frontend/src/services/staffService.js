import api from './api';

function cleanParams(params = {}) {
  const out = {};
  if (params.status) out.status = params.status;
  if (params.category) out.category = params.category;
  return out;
}

export const staffService = {
  async listRequests(params = {}) {
    const { data } = await api.get('/staff/requests', { params: cleanParams(params) });
    return data;
  },
  async getRequest(id) {
    const { data } = await api.get(`/requests/${id}`);
    return data;
  },
  async assign(requestId, payload) {
    const { data } = await api.patch(`/staff/requests/${requestId}/assignment`, payload);
    return data;
  },
  async updateStatus(requestId, payload) {
    const { data } = await api.patch(`/staff/requests/${requestId}/status`, payload);
    return data;
  },
};
