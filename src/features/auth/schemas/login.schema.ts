import type { LoginPayload } from "../types/auth.types";

export function validateLogin(values: LoginPayload) {
  if (!values.email?.trim() && !values.phone?.trim()) {
    return "Use email or phone to continue.";
  }

  if (values.password.trim().length < 8) {
    return "Password must be at least 8 characters.";
  }

  return null;
}
