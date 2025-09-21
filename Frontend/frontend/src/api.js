// Backend API ka base URL yaha rakhenge.
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// token attach krne ke liye
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

export default API;