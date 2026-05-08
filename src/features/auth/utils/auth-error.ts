export class AuthApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
  }
}

export function createNetworkError() {
  return new AuthApiError(
    "Unable to reach the backend. Check that the API is running, VITE_API_BASE_URL is correct, and backend CORS includes your frontend origin.",
    0
  );
}

export async function parseApiError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string };
    return new AuthApiError(body.message || "Authentication request failed", response.status);
  } catch {
    return new AuthApiError("Authentication request failed", response.status);
  }
}
