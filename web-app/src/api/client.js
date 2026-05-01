const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function api(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options
    });
  } catch {
    throw new Error('Backend server ажиллахгүй байна. npm run server эсвэл npm run start ажиллуулна уу.');
  }

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const endpoints = {
  users: '/users',
  courses: '/courses',
  assignments: '/assignments',
  grades: '/grades'
};
