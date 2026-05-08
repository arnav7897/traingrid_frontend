import { useState } from "react";

import { TermsCheckbox } from "./TermsCheckbox";
import { validateSignup } from "../schemas/signup.schema";
import type {
  AuthRole,
  CoachSignupPayload,
  CoachTier,
  CoachingMode,
  Gender,
  SignupPayload,
} from "../types/auth.types";

type SignupFormProps = {
  onSubmit: (payload: SignupPayload) => Promise<void>;
};

const defaultCoachPayload: CoachSignupPayload = {
  role: "coach",
  fullName: "",
  email: "",
  phone: "",
  password: "",
  tier: "ADVANCED",
  specialisations: ["Strength"],
  coachingMode: "HYBRID",
};

export function SignupForm({ onSubmit }: SignupFormProps) {
  const [role, setRole] = useState<AuthRole>("coach");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [clientValues, setClientValues] = useState({
    role: "client" as const,
    fullName: "",
    email: "",
    phone: "",
    password: "",
    gender: "PREFER_NOT_TO_SAY" as Gender,
    dateOfBirth: "",
  });
  const [coachValues, setCoachValues] = useState(defaultCoachPayload);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const payload = role === "coach" ? coachValues : clientValues;

  const updateClient = (field: string, value: string) => {
    setClientValues((current) => ({ ...current, [field]: value }));
  };

  const updateCoach = (field: string, value: string | CoachTier | CoachingMode) => {
    setCoachValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError = validateSignup(payload, acceptTerms);

    if (nextError) {
      setError(nextError);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await onSubmit(payload);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to create account.");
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
          onClick={() => setRole("coach")}
        >
          Coach
        </button>
        <button
          type="button"
          className={role === "client" ? "active" : ""}
          onClick={() => setRole("client")}
        >
          Client
        </button>
      </div>

      <label>
        <span>Full name</span>
        <input
          type="text"
          placeholder="Jordan Rivera"
          value={payload.fullName}
          onChange={(event) =>
            role === "coach"
              ? updateCoach("fullName", event.target.value)
              : updateClient("fullName", event.target.value)
          }
        />
      </label>

      <div className="dual-field">
        <label>
          <span>Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            value={payload.email || ""}
            onChange={(event) =>
              role === "coach"
                ? updateCoach("email", event.target.value)
                : updateClient("email", event.target.value)
            }
          />
        </label>
        <label>
          <span>Phone</span>
          <input
            type="tel"
            placeholder="+1 555 018 2288"
            value={payload.phone || ""}
            onChange={(event) =>
              role === "coach"
                ? updateCoach("phone", event.target.value)
                : updateClient("phone", event.target.value)
            }
          />
        </label>
      </div>

      <label>
        <span>Password</span>
        <input
          type="password"
          placeholder="Create a secure password"
          value={payload.password}
          onChange={(event) =>
            role === "coach"
              ? updateCoach("password", event.target.value)
              : updateClient("password", event.target.value)
          }
        />
      </label>

      {role === "coach" ? (
        <>
          <div className="dual-field">
            <label>
              <span>Tier</span>
              <select
                value={coachValues.tier}
                onChange={(event) => updateCoach("tier", event.target.value as CoachTier)}
              >
                <option value="ADVANCED">Advanced</option>
                <option value="PRO">Pro</option>
                <option value="ELITE">Elite</option>
              </select>
            </label>
            <label>
              <span>Coaching mode</span>
              <select
                value={coachValues.coachingMode}
                onChange={(event) =>
                  updateCoach("coachingMode", event.target.value as CoachingMode)
                }
              >
                <option value="ONLINE">Online</option>
                <option value="IN_PERSON">In person</option>
                <option value="HYBRID">Hybrid</option>
              </select>
            </label>
          </div>

          <label>
            <span>Specialisations</span>
            <input
              type="text"
              placeholder="Strength, Nutrition, Hypertrophy"
              value={coachValues.specialisations.join(", ")}
              onChange={(event) =>
                setCoachValues((current) => ({
                  ...current,
                  specialisations: event.target.value
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                }))
              }
            />
          </label>
        </>
      ) : (
        <div className="dual-field">
          <label>
            <span>Gender</span>
            <select
              value={clientValues.gender}
              onChange={(event) => updateClient("gender", event.target.value)}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
              <option value="PREFER_NOT_TO_SAY">Prefer not to say</option>
            </select>
          </label>
          <label>
            <span>Date of birth</span>
            <input
              type="date"
              value={clientValues.dateOfBirth}
              onChange={(event) => updateClient("dateOfBirth", event.target.value)}
            />
          </label>
        </div>
      )}

      <TermsCheckbox checked={acceptTerms} onChange={setAcceptTerms} />

      {error ? <p className="form-error">{error}</p> : null}

      <button type="submit" className="primary-button" disabled={submitting}>
        {submitting ? "Creating account..." : `Create ${role} account`}
      </button>
    </form>
  );
}
