import { env } from "../../../app/config/env";
import { createNetworkError, parseApiError } from "../utils/auth-error";
import type {
  ApiEnvelope,
  AuthResponse,
  CoachSignupPayload,
  SignupPayload,
} from "../types/auth.types";

function createSignupBody(payload: SignupPayload) {
  const base = {
    fullName: payload.fullName,
    email: payload.email || undefined,
    phone: payload.phone || undefined,
    password: payload.password,
  };

  if (payload.role === "coach") {
    const coachPayload = payload as CoachSignupPayload;
    return {
      ...base,
      tier: coachPayload.tier,
      specialisations: coachPayload.specialisations,
      coachingMode: coachPayload.coachingMode || undefined,
    };
  }

  return {
    ...base,
    gender: payload.gender || undefined,
    dateOfBirth: payload.dateOfBirth || undefined,
  };
}

export async function signupRequest(payload: SignupPayload) {
  let response: Response;

  try {
    response = await fetch(`${env.apiBaseUrl}/auth/${payload.role}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(createSignupBody(payload)),
    });
  } catch {
    throw createNetworkError();
  }

  if (!response.ok) {
    throw await parseApiError(response);
  }

  const body = (await response.json()) as ApiEnvelope<AuthResponse>;
  return body.data;
}
