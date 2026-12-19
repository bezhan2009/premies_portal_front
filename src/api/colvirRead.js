// Colvir is reachable only through the portal backend, which checks the login,
// the role and the client access. The browser never sends SOAP.
const backend = () => import.meta.env.VITE_BACKEND_URL;

export async function readColvir(path) {
  const response = await fetch(`${backend()}/colvir/${path}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("access_token") || ""}` },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error || `HTTP ${response.status}`);
  }
  return response.text();
}
