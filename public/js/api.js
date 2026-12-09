const API_BASE_URL = "/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  if (response.status === 204) return null;
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.details = payload.details;
    throw error;
  }
  return payload.data;
}

export const api = {
  getPlants: (search = "") => request(`/plants${search ? `?search=${encodeURIComponent(search)}` : ""}`),
  getCategories: () => request("/categories"),
  createPlant: (data) => request("/plants", { method: "POST", body: JSON.stringify(data) }),
  updatePlant: (id, data) => request(`/plants/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  deletePlant: (id) => request(`/plants/${id}`, { method: "DELETE" }),
};
