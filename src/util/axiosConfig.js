import axios from "axios";
import { BASE_URL } from "./apiEndpoints";

export const axiosConfig = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Endpoints that don't require authentication
const excludeEndpoints = [
  "/login",
  "/register",
  "/status",
  "/activate",
  "/health",
  "/verify-email",
  "/resend-verification",
];

// Request Interceptor
axiosConfig.interceptors.request.use(
  (config) => {
    const shouldSkipTheToken = excludeEndpoints.some((endpoint) =>
      config.url?.includes(endpoint)
    );

    if (!shouldSkipTheToken) {
      const accessToken = localStorage.getItem("token");

      if (accessToken) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
axiosConfig.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.code === "ECONNABORTED") {
     
    } else if (error.response) {
      switch (error.response.status) {
        case 401:{
          const url = error.config?.url;

          if(url?.includes("/login")) {
            break;
          }
         localStorage.removeItem("token");
         window.location.href = "/login";
         break;
      }

        case 403:
          console.error("Access denied.");
          break;

        case 404:
          console.error("Resource not found.");
          break;

        case 500:
          console.error("Server error. Please try again later.");
          break;

        default:
          console.error(
            error.response.data?.message || "An unexpected error occurred."
          );
      }
    } else {
      console.error("Network error. Please check your connection.");
    }

    return Promise.reject(error);
  }
);



export default axiosConfig;