// URL de la API Laravel. Se puede cambiar con VITE_API_URL en web-editorial/.env
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Auth token and session storage helpers
 */
export function getAuthToken() {
  return localStorage.getItem('editorial_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('editorial_token', token);
  } else {
    localStorage.removeItem('editorial_token');
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem('editorial_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem('editorial_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('editorial_user');
  }
}

/**
 * Fetch wrapper that automatically injects Authorization Bearer header
 */
async function authFetch(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = getAuthToken();

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers
  });

  return handleResponse(response);
}

/**
 * Helper to handle HTTP responses
 */
async function handleResponse(response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMessage = errorData?.message || `HTTP error! Status: ${response.status}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    error.data = errorData;
    throw error;
  }
  const json = await response.json();
  return json.data;
}

// ========================
// AUTHENTICATION (ADMIN)
// ========================

export async function loginAdmin({ username, password }) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const authData = await handleResponse(response);

  // Store token and user details
  if (authData?.token) {
    setAuthToken(authData.token);
    setStoredUser({
      userId: authData.userId,
      username: authData.username,
      fullName: authData.fullName,
      email: authData.email,
      role: authData.role
    });
  }

  return authData;
}

export async function fetchCurrentUserProfile() {
  return authFetch(`${API_BASE_URL}/auth/me`);
}

export async function logoutUser() {
  try {
    await authFetch(`${API_BASE_URL}/auth/logout`, { method: 'POST' });
  } catch (e) {
    console.warn('Error during backend logout notification:', e);
  } finally {
    setAuthToken(null);
    setStoredUser(null);
  }
}

// ========================
// BOOKS
// ========================

export async function fetchBooks(params = {}) {
  const query = new URLSearchParams();
  if (params.title) query.append('title', params.title);
  if (params.categoryId) query.append('categoryId', params.categoryId);
  if (params.authorId) query.append('authorId', params.authorId);
  if (params.onlyActive) query.append('onlyActive', 'true');

  const url = `${API_BASE_URL}/books${query.toString() ? `?${query.toString()}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function fetchBookById(id) {
  const response = await fetch(`${API_BASE_URL}/books/${id}`);
  return handleResponse(response);
}

export async function createBook(bookData) {
  return authFetch(`${API_BASE_URL}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData)
  });
}

export async function updateBook(id, bookData) {
  return authFetch(`${API_BASE_URL}/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData)
  });
}

export async function deleteBook(id) {
  return authFetch(`${API_BASE_URL}/books/${id}`, {
    method: 'DELETE'
  });
}

// ========================
// CATEGORIES
// ========================

export async function fetchCategories(onlyActive = false) {
  const url = `${API_BASE_URL}/categories${onlyActive ? '?onlyActive=true' : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function createCategory(categoryData) {
  return authFetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(categoryData)
  });
}

// ========================
// AUTHORS
// ========================

export async function fetchAuthors(onlyActive = false) {
  const url = `${API_BASE_URL}/authors${onlyActive ? '?onlyActive=true' : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function createAuthor(authorData) {
  return authFetch(`${API_BASE_URL}/authors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(authorData)
  });
}

// ========================
// REVIEWS
// ========================

export async function fetchReviewsByBook(bookId) {
  const response = await fetch(`${API_BASE_URL}/reviews/book/${bookId}`);
  return handleResponse(response);
}

export async function createReview(reviewData) {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reviewData)
  });
  return handleResponse(response);
}

// ========================
// BOOK FILES
// ========================

export async function fetchBookFiles(bookId) {
  const response = await fetch(`${API_BASE_URL}/book-files/book/${bookId}`);
  return handleResponse(response);
}

// ========================
// ROLES
// ========================

export async function fetchRoles() {
  const response = await fetch(`${API_BASE_URL}/roles`);
  return handleResponse(response);
}
