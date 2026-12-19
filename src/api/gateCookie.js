// Photos and the live feed of applications are opened by the browser without
// headers; the login gate (gate.conf) accepts the login for them from this
// same-site cookie. Every change still needs the Authorization header.
let last;

export function syncGateCookie() {
  const token = localStorage.getItem("access_token") || "";
  const value = /^[\w.-]+$/.test(token) ? token : "";
  if (value === last) return;
  last = value;
  document.cookie = `daily_gate=${value}; path=/; SameSite=Strict${value ? "" : "; max-age=0"}`;
}

export function startGateCookie() {
  syncGateCookie();
  setInterval(syncGateCookie, 1000);
  window.addEventListener("auth-session-started", syncGateCookie);
  window.addEventListener("storage", syncGateCookie);
}
