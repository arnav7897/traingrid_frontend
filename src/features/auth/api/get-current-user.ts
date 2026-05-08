import { env } from "../../../app/config/env";
import { createNetworkError, parseApiError } from "../utils/auth-error";
import type { ApiEnvelope, UserProfile } from "../types/auth.types";

export async function getCurrentUser(accessToken: string) {
  let response: Response;

  try {
    response = await fetch(`${env.apiBaseUrl}/auth/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch {
    throw createNetworkError();
  }

  if (!response.ok) {
    throw await parseApiError(response);
  }

  const body = (await response.json()) as ApiEnvelope<UserProfile>;
  return body.data;
}
