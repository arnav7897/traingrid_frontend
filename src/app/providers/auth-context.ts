import { createContext } from "react";

import type {
  AuthResponse,
  LoginPayload,
  SignupPayload,
  UserProfile,
} from "../../features/auth/types/auth.types";
import type { StoredSession } from "../../features/auth/utils/token";

export type AuthContextValue = {
  isReady: boolean;
  isAuthenticated: boolean;
  user: UserProfile | null;
  session: StoredSession | null;
  oauthError: string | null;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  signup: (payload: SignupPayload) => Promise<AuthResponse>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
