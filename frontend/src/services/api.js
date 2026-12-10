import axios from "axios";

export const DEFAULT_LISTING_IMAGE =
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&auto=format&fit=crop&q=60";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  withCredentials: true, // sends session cookies for auth
});

export default api;
