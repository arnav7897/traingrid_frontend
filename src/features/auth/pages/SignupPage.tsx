import { SignupForm } from "../components/SignupForm";
import type { SignupPayload } from "../types/auth.types";

type SignupPageProps = {
  onSubmit: (payload: SignupPayload) => Promise<void>;
};

export function SignupPage({ onSubmit }: SignupPageProps) {
  return <SignupForm onSubmit={onSubmit} />;
}
