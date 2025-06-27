// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:4009/api",
// });

// export const getApplications = () => api.get("/applications");
// export const createApplication = (data) => api.post("/applications", data);
// export const updateApplication = (id, data) =>
//   api.put(`/applications/${id}`, data);
// export const deleteApplication = (id) => api.delete(`/applications/${id}`);

// export const getJobs = () => api.get("/jobs");
// export const createJob = (data) => api.post("/jobs", data);
// export const updateJob = (id, data) => api.put(`/jobs/${id}`, data);
// export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// export const getInterviews = () => api.get("/interviews");
// export const createInterview = (data) => api.post("/interviews", data);
// export const updateInterview = (id, data) => api.put(`/interviews/${id}`, data);
// export const deleteInterview = (id) => api.delete(`/interviews/${id}`);

// export const getPlacementDrives = () => api.get("/placement-drives");
// export const createPlacementDrive = (data) =>
//   api.post("/placement-drives", data);
// export const updatePlacementDrive = (id, data) =>
//   api.put(`/placement-drives/${id}`, data);
// export const deletePlacementDrive = (id) =>
//   api.delete(`/placement-drives/${id}`);

// export const getAcademicRecords = () => api.get("/academic-records");
// export const updateAcademicRecord = (data) =>
//   api.put("/academic-records", data);
// export const deleteAcademicRecord = (id) =>
//   api.delete(`/academic-records/${id}`);

// export const getAdminDashboard = () => api.get("/admin/dashboard");
// export const getAdminReport = () => api.get("/admin/report");
import axios from "axios";

const api = axios.create({
  baseURL: "https://college-backend-2-o810.onrender.com/api",
});

// Add request interceptor to log and handle 401
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
      console.log("Request headers:", config.headers); // Debug log
    } else {
      console.log("No token available for request");
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const getApplications = () => api.get("/applications");
export const createApplication = (data) => api.post("/applications", data);
export const updateApplication = (id, data) =>
  api.put(`/applications/${id}`, data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);

export const getJobs = () => api.get("/jobs");
export const createJob = (data) => api.post("/jobs", data);
export const updateJob = (id, data) => api.put(`/jobs/${id}`, data);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

export const getInterviews = () => api.get("/interviews");
export const createInterview = (data) => api.post("/interviews", data);
export const updateInterview = (id, data) => api.put(`/interviews/${id}`, data);
export const deleteInterview = (id) => api.delete(`/interviews/${id}`);

export const getPlacementDrives = () => api.get("/placement-drives");
export const createPlacementDrive = (data) =>
  api.post("/placement-drives", data);
export const updatePlacementDrive = (id, data) =>
  api.put(`/placement-drives/${id}`, data);
export const deletePlacementDrive = (id) =>
  api.delete(`/placement-drives/${id}`);

export const getAcademicRecords = () => api.get("/academic-records");
export const updateAcademicRecord = (data) =>
  api.put("/academic-records", data);
export const deleteAcademicRecord = (id) =>
  api.delete(`/academic-records/${id}`);

export const getAdminDashboard = () => api.get("/admin/dashboard");
export const getAdminReport = () => api.get("/admin/report");
