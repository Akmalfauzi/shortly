import axios from "axios";

const VITE_API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const VITE_API_PREFIX = import.meta.env.VITE_API_PREFIX || "/api";
const VITE_API_VERSION = import.meta.env.VITE_API_VERSION || "v1";

if (VITE_API_BASE_URL) {
  axios.defaults.baseURL = `${VITE_API_BASE_URL}${VITE_API_PREFIX}/${VITE_API_VERSION}`;
} else {
  axios.defaults.baseURL = "http://localhost:3000/api/v1";
}

export const api = axios.create({
  baseURL: axios.defaults.baseURL,
});