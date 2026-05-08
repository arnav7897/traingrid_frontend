import type { SignupPayload } from "../types/auth.types";

export function validateSignup(values: SignupPayload, acceptTerms: boolean) {
  if (!values.fullName.trim()) {
    return "Full name is required.";
  }

  if (!values.email?.trim() && !values.phone?.trim()) {
    return "Email or phone is required.";
  }

  if (values.password.trim().length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!acceptTerms) {
    return "Please accept the terms to continue.";
  }

  if (values.role === "coach") {
    if (!values.specialisations.length) {
      return "Add at least one coaching specialisation.";
    }
  }

  return null;
}
