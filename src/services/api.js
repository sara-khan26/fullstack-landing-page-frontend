import axios from "axios";

const API = axios.create({
  baseURL: "https://fullstack-landing-page-backend-lx3c.onrender.com",
});

export default API;
