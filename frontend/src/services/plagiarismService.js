import api from './api';

export const plagiarismService = {
  /**
   * Upload multiple files to the backend
   * @param {File[]} files Array of file objects
   */
  uploadFiles: async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    
    const response = await api.post('/upload-files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  /**
   * Fetch all similarity results
   */
  getResults: async () => {
    const response = await api.get('/results');
    return response.data;
  },

  /**
   * Compare two specific files by their identifiers
   * @param {string|number} fileId1 
   * @param {string|number} fileId2 
   */
  compareFiles: async (fileId1, fileId2) => {
    const response = await api.post('/compare', { fileId1, fileId2 });
    return response.data;
  }
};
