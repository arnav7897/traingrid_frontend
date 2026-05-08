import { AUTH_STORAGE_KEY } from "../../../app/store/auth.store";
import type { AuthResponse, AuthTokens, UserProfile } from "../types/auth.types";

export type StoredSession = {
  user: UserProfile;
  tokens: AuthTokens;
};

export function getStoredSession(): StoredSession | null {
  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as StoredSession;
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

export function persistSession(response: AuthResponse): StoredSession {
  const session = {
    user: response.user,
    tokens: response.tokens,
  };

  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  return session;
}

export function clearStoredSession() {
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

function decodeBase64Url(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = normalized.length % 4 === 0 ? "" : "=".repeat(4 - (normalized.length % 4));
  return atob(normalized + padding);
}

export function consumeOAuthCallbackResult() {
  const hash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : window.location.hash;

  if (!hash) {
    return { session: null as StoredSession | null, error: null as string | null };
  }

  const params = new URLSearchParams(hash);

  if (params.get("auth_callback") !== "google") {
    return { session: null as StoredSession | null, error: null as string | null };
  }

  const error = params.get("error");
  const encodedSession = params.get("session");

  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);

  if (error) {
    return { session: null as StoredSession | null, error };
  }

  if (!encodedSession) {
    return { session: null as StoredSession | null, error: "missing_session" };
  }

  try {
    const decoded = JSON.parse(decodeBase64Url(encodedSession)) as AuthResponse;
    return { session: persistSession(decoded), error: null as string | null };
  } catch {
    return { session: null as StoredSession | null, error: "invalid_session" };
  }
}
