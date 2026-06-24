const BASE = '/api';

function getToken() {
  return localStorage.getItem('adiba_token');
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(options.headers as Record<string, string> || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export async function apiUpload(path: string, formData: FormData) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Upload failed' }));
    throw new Error(err.error || 'Upload failed');
  }
  return res.json();
}

export async function apiUploadPut(path: string, formData: FormData) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Update failed' }));
    throw new Error(err.error || 'Update failed');
  }
  return res.json();
}

// Auth
export const login = (email: string, password: string) =>
  apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });

export const verifyToken = () => apiFetch('/auth/verify');

// Menu
export const getMenu = () => apiFetch('/menu');
export const deleteMenuItem = (id: number) => apiFetch(`/menu/${id}`, { method: 'DELETE' });

// Reservations
export const submitReservation = (data: object) =>
  apiFetch('/reservations', { method: 'POST', body: JSON.stringify(data) });
export const getReservations = () => apiFetch('/reservations');
export const getUnreadCount = () => apiFetch('/reservations/unread-count');
export const markReservationRead = (id: number) =>
  apiFetch(`/reservations/${id}/read`, { method: 'PUT' });
export const updateReservationStatus = (id: number, status: string) =>
  apiFetch(`/reservations/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
export const deleteReservation = (id: number) =>
  apiFetch(`/reservations/${id}`, { method: 'DELETE' });

// Gallery
export const getGallery = () => apiFetch('/gallery');
export const deleteGalleryItem = (id: number) => apiFetch(`/gallery/${id}`, { method: 'DELETE' });
