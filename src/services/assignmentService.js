import API from './api';

const assignmentService = {
  getAllAssignments: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.branch) params.append('branch', filters.branch);
    if (filters.semester) params.append('semester', filters.semester);
    if (filters.subject) params.append('subject', filters.subject);
    if (filters.search) params.append('search', filters.search);
    
    const response = await API.get(`/assignments?${params.toString()}`);
    return response.data;
  },
  
  createAssignment: async (formData) => {
    const response = await API.post('/assignments', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },
  
  deleteAssignment: async (id) => {
    const response = await API.delete(`/assignments/${id}`);
    return response.data;
  }
};

export default assignmentService;
