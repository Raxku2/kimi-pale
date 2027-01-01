import { ofetch } from "ofetch";

const api = ofetch.create({
  baseURL: import.meta.env.VITE_BACKEND_BASE_URL,
  credentials: "include", // needed for HttpOnly cookies (backend CORS must use an explicit origin not "*")
});

// Shared promise so parallel 401 errors trigger only one refresh request
let refreshPromise = null;

const refreshAuthToken = () => {
  if (!refreshPromise) {
    refreshPromise = api("/auth/refresh", {
      method: "POST", // change to "GET" if your backend expects GET
      retry: 0,
    }).finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
};

export const useFetch = () => {
  const apiFetch = async (
    endpoint,
    { method = "GET", params, body, headers = {}, skipAuthRefresh = false, ...rest } = {},
  ) => {
    const upperMethod = method.toUpperCase();
    const shouldSendBody =
      body !== undefined && body !== null && upperMethod !== "GET" && upperMethod !== "HEAD";

    const options = {
      ...rest,
      method: upperMethod,
      query: params,
      headers,
      body: shouldSendBody ? body : undefined,
    };

    try {
      return await api(endpoint, options);
    } catch (err) {
      const status = err?.response?.status ?? err?.statusCode;
      const pathname = new URL(endpoint, window.location.origin).pathname.replace(/\/+$/, "");
      const isRefreshCall = pathname === "/auth/refresh" || pathname.endsWith("/auth/refresh");

      if (status !== 401 || skipAuthRefresh || isRefreshCall) {
        throw err;
      }

      try {
        await refreshAuthToken();
      } catch (refreshErr) {
        // Clear user state or navigate to login here if needed
        throw refreshErr;
      }

      // Retry the original request directly through api() so a second 401 throws instead of looping
      return await api(endpoint, { ...options, retry: options.retry ?? 0 });
    }
  };

  return { apiFetch };
};
