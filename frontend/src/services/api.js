import axios from "axios";
import useAuthStore from "../components/store/authStore.js";

const configuredApi = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const useLocalProxy = import.meta.env.DEV && configuredApi.replace(/\/$/, "") === "http://localhost:3000/api";

const api = axios.create(
    {
        baseURL: useLocalProxy ? "/api" : configuredApi
    }
)
api.interceptors.request.use((config) => {
    const { token } = useAuthStore.getState();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config
})

api.interceptors.response.use(
    (res) => res,
    (error) => {
        if (error.response?.status === 401) {
            const { token, logout } = useAuthStore.getState();
            const isAuthRoute = error.config?.url?.startsWith("/auth/");
            if (!isAuthRoute && token && error.config?.headers?.Authorization === `Bearer ${token}`) {
                logout();
            }
        }
        return Promise.reject(error)
    }
)

export default api;
