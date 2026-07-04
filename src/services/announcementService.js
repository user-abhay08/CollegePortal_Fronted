import API from './api';

const announcementService = {
  getAllAnnouncements: async () => {
    const response = await API.get('/announcements');
    return response.data;
  },
  
  createAnnouncement: async (announcementData) => {
    const response = await API.post('/announcements', announcementData);
    return response.data;
  },
  
  deleteAnnouncement: async (id) => {
    const response = await API.delete(`/announcements/${id}`);
    return response.data;
  }
};

export default announcementService;
