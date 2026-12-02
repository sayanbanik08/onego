const configuredBackendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.trim();

export const backendBaseUrl = (
  configuredBackendUrl ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:8080"
    : "https://onego-backend.onrender.com")
).replace(/\/+$/, "");
