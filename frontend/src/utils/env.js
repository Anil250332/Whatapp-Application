const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL;

export const BACKEND_URL = (configuredBackendUrl || "http://localhost:8000/api").replace(/\/+$/, "");