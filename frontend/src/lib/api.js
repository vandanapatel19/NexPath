import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const apiLogin = async (credentials) => {
  const res = await API.post("/auth/login", credentials);
  return res.data;
};

export const apiRegister = async (userData) => {
  const res = await API.post("/auth/register", userData);
  return res.data;
};

export const apiGetMe = async () => {
  const res = await API.get("/auth/me");
  return res.data;
};

// User API
export const apiUpdateProfile = async (data) => {
  const res = await API.put("/users/profile", data);
  return res.data;
};

export const apiGetOnboardingStatus = async () => {
  const res = await API.get("/users/onboarding-status");
  return res.data;
};

// Dashboard API
export const apiGetIndustryInsights = async () => {
  const res = await API.get("/dashboard/insights");
  return res.data;
};

// Interview API
export const apiGenerateQuiz = async () => {
  const res = await API.post("/interview/quiz");
  return res.data;
};

export const apiSaveQuizResult = async (questions, answers, score) => {
  const res = await API.post("/interview/assessment", { questions, answers, score });
  return res.data;
};

export const apiGetAssessments = async () => {
  const res = await API.get("/interview/assessments");
  return res.data;
};

// Resume API
export const apiSaveResume = async (content) => {
  const res = await API.post("/resume", { content });
  return res.data;
};

export const apiGetResume = async (id) => {
  const res = await API.get(id ? `/resume/${id}` : "/resume/latest");
  return res.data;
};

export const apiGetResumes = async () => {
  const res = await API.get("/resume/all");
  return res.data;
};

export const apiDeleteResume = async (id) => {
  const res = await API.delete(`/resume/${id}`);
  return res.data;
};

export const apiImproveWithAI = async ({ current, type }) => {
  const res = await API.post("/resume/improve", { current, type });
  return res.data;
};

// Cover Letter API
export const apiGenerateCoverLetter = async (data) => {
  const res = await API.post("/cover-letter/generate", data);
  return res.data;
};

export const apiGetCoverLetters = async () => {
  const res = await API.get("/cover-letter");
  return res.data;
};

export const apiGetCoverLetter = async (id) => {
  const res = await API.get(`/cover-letter/${id}`);
  return res.data;
};

export const apiDeleteCoverLetter = async (id) => {
  const res = await API.delete(`/cover-letter/${id}`);
  return res.data;
};

export default API;
