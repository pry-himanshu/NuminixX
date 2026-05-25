export const GROQ_PROXY_URL = import.meta.env.VITE_GROQ_PROXY_URL;

if (!GROQ_PROXY_URL) {
  throw new Error('Missing VITE_GROQ_PROXY_URL environment variable. Please set it in your .env file.');
}
