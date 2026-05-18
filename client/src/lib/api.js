const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const getToken = () => localStorage.getItem('botik_token');

const request = async (method, path, body) => {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
};

export const get  = (path)        => request('GET',    path);
export const post = (path, body)  => request('POST',   path, body);
export const patch = (path, body) => request('PATCH',  path, body);
export const put = (path, body)   => request('PUT',    path, body);
export const del  = (path)        => request('DELETE', path);
