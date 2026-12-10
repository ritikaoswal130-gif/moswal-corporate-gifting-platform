export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api/v1";

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
) {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  const isForm = typeof FormData !== "undefined" && options.body instanceof FormData;
  const headers = {
    // let the browser set the multipart boundary for FormData uploads
    ...(isForm ? {} : { "Content-Type": "application/json" }),
    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
    ...options.headers,
  };

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    }
  );

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok)
    throw new Error(
      data?.error || data?.message || "Something went wrong"
    );

  return data;
}
