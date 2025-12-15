import axios from "axios";
import config from "../config/config";

const authToken = localStorage.getItem("authToken");

const api = axios.create({
  baseURL: config.apiUrl ? `${config.apiUrl}/api` : "/api",
  headers: {
    Authorization: authToken ? `Bearer ${authToken}` : undefined,
  },
});

export default api;
