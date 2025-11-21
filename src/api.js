import axios from "axios";

const api = axios.create({
  baseURL: "https://ems-backend-1-gsc6.onrender.com/api/employees"
});

export default api;

