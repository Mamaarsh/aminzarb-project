import axios from "axios";

export const baseUrl = "http://127.0.0.1:8000/api"
export const baseUrlUpload = "http://127.0.0.1:8000/api"
export const baseUrlImage = "http://127.0.0.1:8000/api/images"

export const axiosJWT = axios.create();
// utils/addLangToUrl.ts
export function addLangToUrl(url: string, lang: string) {
  try {
    const urlObj = new URL(url, typeof window !== "undefined" ? window.location.origin : "https://example.com");
    const pathParts = urlObj.pathname.split("/").filter(Boolean);

    const supportedLangs = ["fa", "en"];

    if (supportedLangs.includes(pathParts[0])) {
      pathParts.shift();
    }

    if (lang === "en") {
      pathParts.unshift("en");
    }

    // Build a relative URL (pathname + search + hash) so Next's router.push works reliably
    const newPathname = "/" + pathParts.join("/");
    const relative = newPathname + urlObj.search + urlObj.hash;
    return relative;
  } catch (e) {
    console.error("Invalid URL:", url);
    return url;
  }
}

