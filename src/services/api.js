const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const TOKEN_STORAGE_KEY = "ecoBuyToken";
export const USER_STORAGE_KEY = "ecobuy_user";

export const getAuthToken = () => localStorage.getItem(TOKEN_STORAGE_KEY);

export const setAuthSession = ({ token, user }) => {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
};

export const clearAuthSession = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
};

export const apiRequest = async (path, options = {}) => {
  const token = getAuthToken();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
};

export const authApi = {
  register: (payload) =>
    apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  profile: () => apiRequest("/auth/profile"),
};

export const productApi = {
  list: (query = "") => apiRequest(`/products${query}`),
  details: (id) => apiRequest(`/products/${id}`),
  create: (payload) =>
    apiRequest("/products", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) =>
    apiRequest(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  remove: (id) => apiRequest(`/products/${id}`, { method: "DELETE" }),
};

export const cartApi = {
  get: () => apiRequest("/cart"),
  add: (productId, quantity = 1) =>
    apiRequest("/cart/add", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    }),
  remove: (productId) =>
    apiRequest(`/cart/${productId}`, {
      method: "DELETE",
    }),
};

export const orderApi = {
  create: (products) =>
    apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify({ products }),
    }),
  listMine: () => apiRequest("/orders/my-orders"),
  details: (id) => apiRequest(`/orders/${id}`),
};

export const carbonApi = {
  details: (productId) => apiRequest(`/carbon/${productId}`),
  calculate: (payload) =>
    apiRequest("/carbon/calculate", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
