import axios from "axios";

// Ganti dengan IP komputer/server backend Anda
// Jangan gunakan localhost di emulator/device fisik
const API = axios.create({
  baseURL: "http://10.1.11.239:8080/api/phonebook", // untuk Android Emulator
  // baseURL: "http://localhost:8081/api/phonebook", // untuk iOS Emulator
  // baseURL: "http://[IP-KOMPUTER-ANDA]:8081/api/phonebook", // untuk device fisik
  timeout: 10000,
});

// Add interceptor untuk debugging
API.interceptors.request.use(
  (config) => {
    console.log("Request:", config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.log("Request Error:", error);
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  (response) => {
    console.log("Response:", response.status, response.data);
    return response;
  },
  (error) => {
    console.log("Response Error:", error.message);
    return Promise.reject(error);
  }
);

export default API;