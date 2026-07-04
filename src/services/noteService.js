import API from './api';

const noteService = {
  getAllNotes: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.branch) params.append('branch', filters.branch);
    if (filters.semester) params.append('semester', filters.semester);
    if (filters.subject) params.append('subject', filters.subject);
    if (filters.search) params.append('search', filters.search);
    
    const response = await API.get(`/notes?${params.toString()}`);
    return response.data;
  },
  
  createNote: async (formData) => {
    const response = await API.post('/notes', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },
  
  deleteNote: async (id) => {
    const response = await API.delete(`/notes/${id}`);
    return response.data;
  }
};

export default noteService;
