// Shared-password auth. The session cookie stores a SHA-256 digest of the
// password + salt, so the raw password never sits in the browser and changing
// APP_PASSWORD invalidates every session. Uses Web Crypto so the same code
// runs in middleware (edge) and server actions (node).

const SALT = "better-grow-pilot-v1";

export async function authToken(): Promise<string> {
  const password = process.env.APP_PASSWORD ?? "";
  const data = new TextEncoder().encode(`${SALT}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function isValidToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  return token === (await authToken());
}
