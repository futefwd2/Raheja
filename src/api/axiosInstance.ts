import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://krahejabackend.onrender.com/api",
  timeout: 10000,
});

// Optional: interceptors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default axiosInstance;