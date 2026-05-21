import { apiFetch } from "./client";

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
};

export async function signIn(email: string, password: string) {
  return apiFetch<AuthResponse>("/User/sign-in", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function refreshAuthToken(refreshToken: string) {
  return apiFetch<AuthResponse>("/User/refresh-token", {
    method: "POST",
    body: JSON.stringify({
      refreshToken,
      token: refreshToken,
    }),
  });
}
export async function signOut() {
  return apiFetch("/User/sign-out", {
    method: "POST",
  });
}