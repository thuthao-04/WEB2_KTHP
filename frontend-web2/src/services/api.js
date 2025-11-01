import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

// Gắn token trước khi gửi request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  console.log(localStorage.getItem("token"));

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Xử lý lỗi khi token hết hạn
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && ( error.response.status === 403)) {
      localStorage.removeItem("token"); 
      window.location.href = "/login";  
    }
    return Promise.reject(error);
  }
);

export default API;
