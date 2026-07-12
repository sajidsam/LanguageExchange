import apiClient from "./apiClient";

export const tutorService = {
  getStats: async () => {
    const { data } = await apiClient.get("/stats");
    return data;
  },

  getTutors: async ({ category, search, sort } = {}) => {
    const params = {};
    if (category && category !== "all") params.category = category;
    if (search && search.trim()) params.search = search.trim();
    if (sort) params.sort = sort;
    const { data } = await apiClient.get("/tutors", { params });
    return data;
  },

  getTutorById: async (id) => {
    const { data } = await apiClient.get(`/tutors/${id}`);
    return data;
  },

  getMyTutorials: async (email) => {
    const { data } = await apiClient.get(`/tutors/my-tutorials/${encodeURIComponent(email)}`);
    return data;
  },

  addTutorial: async (tutorialData) => {
    const { data } = await apiClient.post("/tutors", tutorialData);
    return data;
  },

  updateTutorial: async (id, tutorialData) => {
    const { data } = await apiClient.put(`/tutors/${id}`, tutorialData);
    return data;
  },

  deleteTutorial: async (id) => {
    const { data } = await apiClient.delete(`/tutors/${id}`);
    return data;
  },

  incrementReview: async (id) => {
    const { data } = await apiClient.patch(`/tutors/${id}/review`);
    return data;
  },

  bookTutor: async (bookingData) => {
    const { data } = await apiClient.post("/bookings", bookingData);
    return data;
  },

  getBookedTutors: async (email) => {
    const { data } = await apiClient.get(`/bookings/${encodeURIComponent(email)}`);
    return data;
  },
};
