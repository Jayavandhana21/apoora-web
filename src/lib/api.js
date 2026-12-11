// Same endpoints & auth header as the original project.
// Move the key to .env (VITE_API_KEY) before pushing to a public GitHub repo.
export const baseUrl =
  import.meta.env.VITE_API_BASE_URL || "https://sparkredeem.com/sparkypik/";
const authKey = import.meta.env.VITE_API_KEY || "";

const getHeaders = () => ({
  "Content-Type": "application/json",
  authentication: authKey,
});

export async function postApi(endpoint, body = {}) {
  const res = await fetch(baseUrl + endpoint, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Server error: ${res.status}`);
  return data;
}

export async function getApi(endpoint) {
  const res = await fetch(baseUrl + endpoint, { method: "GET", headers: getHeaders() });
  return res.json();
}

export async function postFormData(endpoint, formData) {
  const res = await fetch(baseUrl + endpoint, {
    method: "POST",
    headers: { authentication: authKey },
    body: formData,
  });
  return res.json();
}

// Backend sends Success as 1 or "1"
export const isSuccess = (data) => Number(data?.Response?.Success) === 1;
