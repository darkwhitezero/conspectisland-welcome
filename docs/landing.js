import { APP_BASE_URL } from "./app-config.js";

const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const appUrl = isLocal ? `http://${window.location.hostname}:5173/` : APP_BASE_URL;

function getAppBaseUrl(value) {
  try {
    const url = new URL(value);
    const isHttps = url.protocol === "https:";
    const isLocalHttp = isLocal && url.protocol === "http:";
    if ((!isHttps && !isLocalHttp) || url.username || url.password || url.search || url.hash) {
      return null;
    }

    if (!url.pathname.endsWith("/")) {
      url.pathname += "/";
    }
    return url;
  } catch {
    return null;
  }
}

const appBase = getAppBaseUrl(appUrl);

if (appBase) {
  for (const link of document.querySelectorAll("a[data-auth]")) {
    link.href = new URL(link.dataset.auth, appBase).href;
    link.hidden = false;
  }

  document.querySelector("[data-auth-section]").hidden = false;
}
