/**
 * Server-only settings. API_URL is read on the server so the browser never sees where the API lives.
 * Leave it unset to run the store as a design concept with checkout turned off.
 */
export function getEnv() {
  const apiUrl = process.env.API_URL?.trim().replace(/\/+$/, "") || null;
  return { apiUrl };
}
