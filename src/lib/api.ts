const API_BASE = '/api';

const getToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('KSU_MARKETPLACE_TOKEN');
};

const getHeaders = (json = true) => {
  const headers = new Headers();
  if (json) headers.append('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.append('Authorization', `Bearer ${token}`);
  return headers;
};

async function request(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const text = await response.text();
  const data = text ? JSON.parse(text) : {};

  if (!response.ok) {
    const message = data?.message || response.statusText || 'API request failed';
    throw new Error(message);
  }

  return data;
}

export async function authPhone(body: { phone: string; name?: string; department?: string }) {
  return request('/users/auth/phone', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(body)
  });
}

export async function getCurrentUser() {
  return request('/users/me', {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function getMyTransactions() {
  return request('/users/transactions', {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function createTransaction(body: { listingId: string; priceAgreed: number; meetupLocation: string; meetupTime?: string }) {
  return request('/transactions', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(body)
  });
}

export async function fetchListings(query?: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') {
        params.append(key, String(value));
      }
    }
  }

  return request(`/listings?${params.toString()}`, {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function fetchFeaturedListings() {
  return request('/listings/featured', {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function fetchListing(id: string) {
  return request(`/listings/${id}`, {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function createListing(formData: FormData) {
  return request('/listings', {
    method: 'POST',
    headers: getToken() ? new Headers({ Authorization: `Bearer ${getToken()}` }) : undefined,
    body: formData
  });
}

export async function confirmTransaction(transactionId: string) {
  return request(`/transactions/${transactionId}/confirm`, {
    method: 'PUT',
    headers: getHeaders()
  });
}

export async function getMyListings() {
  return request('/users/listings', {
    method: 'GET',
    headers: getHeaders()
  });
}

export async function expressInterest(listingId: string) {
  return request(`/listings/${listingId}/interest`, {
    method: 'POST',
    headers: getHeaders()
  });
}

export async function getUserProfile(userId: string) {
  return request(`/users/${userId}`, {
    method: 'GET',
    headers: getHeaders()
  });
}
