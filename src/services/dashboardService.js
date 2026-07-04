import API from './api';

const dashboardService = {
  getDashboardCounts: async () => {
    const response = await API.get('/dashboard/counts');
    return response.data;
  }
};

export default dashboardService;
