export const API_BASE_URL = 'http://localhost:5001'
export function apiUrl(path) {
  if (!path.startsWith('/')) path = `/${path}`
  return `${API_BASE_URL}${path}`
}

