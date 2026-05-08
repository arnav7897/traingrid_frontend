import { env } from "../../../app/config/env";
import { createNetworkError, parseApiError } from "../utils/auth-error";
import type { ApiEnvelope, AuthResponse, LoginPayload } from "../types/auth.types";

export async function loginRequest(payload: LoginPayload) {
  let response: Response;

  try {
    response = await fetch(`${env.apiBaseUrl}/auth/${payload.role}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: payload.email || undefined,
        phone: payload.phone || undefined,
        password: payload.password,
      }),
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
