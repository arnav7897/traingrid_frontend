export type AuthRole = "client" | "coach";

export type CoachTier = "ADVANCED" | "PRO" | "ELITE";
export type CoachingMode = "ONLINE" | "HYBRID" | "IN_PERSON";
export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";

export type UserProfile = {
  id: string;
  role: AuthRole;
  fullName: string;
  email: string | null;
  phone: string | null;
  isActive: boolean;
  createdAt: string;
  gender?: Gender | null;
  tier?: CoachTier | null;
  specialisations?: string[];
  coachingMode?: CoachingMode | null;
  isVerified?: boolean;
};

export type AuthTokens = {
  tokenType: "Bearer";
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: string;
  refreshTokenExpiresIn: string;
};

export type AuthResponse = {
  user: UserProfile;
  tokens: AuthTokens;
};

export type LoginPayload = {
  role: AuthRole;
  email?: string;
  phone?: string;
  password: string;
};

type BaseSignupPayload = {
  role: AuthRole;
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
};

export type ClientSignupPayload = BaseSignupPayload & {
  role: "client";
  gender?: Gender;
  dateOfBirth?: string;
};

export type CoachSignupPayload = BaseSignupPayload & {
  role: "coach";
  tier: CoachTier;
  specialisations: string[];
  coachingMode?: CoachingMode;
};

export type SignupPayload = ClientSignupPayload | CoachSignupPayload;

export type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data: T;
};
