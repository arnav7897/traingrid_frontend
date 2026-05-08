import {
  useState,
  type PropsWithChildren,
} from "react";

import { loginRequest } from "../../features/auth/api/login";
import { logoutRequest } from "../../features/auth/api/logout";
import { signupRequest } from "../../features/auth/api/signup";
import type { AuthResponse } from "../../features/auth/types/auth.types";
import {
  clearStoredSession,
  consumeOAuthCallbackResult,
  getStoredSession,
  persistSession,
  type StoredSession,
} from "../../features/auth/utils/token";
import { AuthContext, type AuthContextValue } from "./auth-context";

export function AuthProvider({ children }: PropsWithChildren) {
  const [bootState] = useState(() => consumeOAuthCallbackResult());
  const [session, setSession] = useState<StoredSession | null>(() => bootState.session ?? getStoredSession());
  const [oauthError, setOauthError] = useState<string | null>(() => bootState.error);

  const setAndPersistSession = (response: AuthResponse) => {
    const nextSession = persistSession(response);
    setSession(nextSession);
    setOauthError(null);
    return response;
  };

  const value: AuthContextValue = {
    isReady: true,
    isAuthenticated: Boolean(session?.user),
    user: session?.user ?? null,
    session,
    oauthError,
    login: async (payload) => setAndPersistSession(await loginRequest(payload)),
    signup: async (payload) => setAndPersistSession(await signupRequest(payload)),
    logout: async () => {
      try {
        await logoutRequest(session?.tokens.accessToken);
      } catch {
        // Clear local session even if backend logout is unreachable.
      }
      clearStoredSession();
      setSession(null);
      setOauthError(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
