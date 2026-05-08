import { env } from "../../../app/config/env";
import { createNetworkError, parseApiError } from "../utils/auth-error";

export async function logoutRequest(accessToken?: string) {
  let response: Response;

  try {
    response = await fetch(`${env.apiBaseUrl}/auth/logout`, {
      method: "POST",
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : undefined,
    });
  } catch {
    throw createNetworkError();
  }

  if (!response.ok) {
    throw await parseApiError(response);
  }
}
