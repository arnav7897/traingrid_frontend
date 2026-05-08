import { useState } from "react";

import { validateLogin } from "../schemas/login.schema";
import type { AuthRole, LoginPayload } from "../types/auth.types";

type LoginFormProps = {
  role: AuthRole;
  onRoleChange: (role: AuthRole) => void;
  onSubmit: (payload: LoginPayload) => Promise<void>;
  onForgotPassword: () => void;
};

export function LoginForm({ role, onRoleChange, onSubmit, onForgotPassword }: LoginFormProps) {
  const [values, setValues] = useState<LoginPayload>({
    role,
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field: keyof LoginPayload, value: string | AuthRole) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError = validateLogin(values);

    if (nextError) {
      setError(nextError);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await onSubmit(values);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to log in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <div className="segmented-control">
        <button
          type="button"
          className={role === "coach" ? "active" : ""}
          onClick={() => {
            updateField("role", "coach");
            onRoleChange("coach");
          }}
        >
          Coach
        </button>
        <button
          type="button"
          className={role === "client" ? "active" : ""}
          onClick={() => {
            updateField("role", "client");
            onRoleChange("client");
          }}
        >
          Client
        </button>
      </div>

      <label>
        <span>Email</span>
        <input
          type="email"
          placeholder="coach@traingrid.ai"
          value={values.email || ""}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </label>

      <label>
        <span>Phone</span>
        <input
          type="tel"
          placeholder="+1 555 018 2288"
          value={values.phone || ""}
          onChange={(event) => updateField("phone", event.target.value)}
        />
      </label>

      <label>
        <span>Password</span>
        <input
          type="password"
          placeholder="At least 8 characters"
          value={values.password}
          onChange={(event) => updateField("password", event.target.value)}
        />
      </label>

      <button type="button" className="text-button" onClick={onForgotPassword}>
        Forgot password
      </button>

      {error ? <p className="form-error">{error}</p> : null}

      <button type="submit" className="primary-button" disabled={submitting}>
        {submitting ? "Logging in..." : `Log in as ${role}`}
      </button>
    </form>
  );
}
