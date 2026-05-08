import { useMemo, useState } from "react";

import { env } from "../../../app/config/env";
import { useAuth } from "../../../app/providers/useAuth";
import { AuthHeader } from "../components/AuthHeader";
import { LoginForm } from "../components/LoginForm";
import { SocialLoginButtons } from "../components/SocialLoginButtons";
import { ForgotPasswordPage } from "./ForgotPasswordPage";
import { SignupPage } from "./SignupPage";
import { VerifyOTPPage } from "./VerifyOTPPage";
import type { LoginPayload, SignupPayload } from "../types/auth.types";

type AuthView = "login" | "signup" | "forgot" | "oauth";

function DashboardHome() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <main className="dashboard-shell">
      <section className="dashboard-panel hero-panel">
        <span className="pill">Active session</span>
        <h1>Welcome back, {user.fullName.split(" ")[0]}</h1>
        <p>
          You are signed in as a {user.role}. This session is powered by the backend token response
          and persisted in local storage so the frontend can restore your state on refresh.
        </p>
        <div className="dashboard-stats">
          <article>
            <strong>{user.role}</strong>
            <span>Account type</span>
          </article>
          <article>
            <strong>{user.email || user.phone || "Profile only"}</strong>
            <span>Primary identity</span>
          </article>
          <article>
            <strong>{user.isActive ? "Active" : "Disabled"}</strong>
            <span>Backend status</span>
          </article>
        </div>
        <button type="button" className="primary-button" onClick={logout}>
          Log out
        </button>
      </section>

      <section className="dashboard-panel detail-panel">
        <h2>Profile payload</h2>
        <dl className="detail-grid">
          <div>
            <dt>User ID</dt>
            <dd>{user.id}</dd>
          </div>
          <div>
            <dt>Created</dt>
            <dd>{new Date(user.createdAt).toLocaleString()}</dd>
          </div>
          {user.specialisations?.length ? (
            <div>
              <dt>Specialisations</dt>
              <dd>{user.specialisations.join(", ")}</dd>
            </div>
          ) : null}
          {user.tier ? (
            <div>
              <dt>Tier</dt>
              <dd>{user.tier}</dd>
            </div>
          ) : null}
          {user.coachingMode ? (
            <div>
              <dt>Coaching mode</dt>
              <dd>{user.coachingMode}</dd>
            </div>
          ) : null}
          {user.gender ? (
            <div>
              <dt>Gender</dt>
              <dd>{user.gender}</dd>
            </div>
          ) : null}
        </dl>
      </section>
    </main>
  );
}

function AuthShell() {
  const { login, signup, oauthError } = useAuth();
  const [view, setView] = useState<AuthView>("login");
  const [selectedProvider, setSelectedProvider] = useState("Google");
  const [loginRole, setLoginRole] = useState<"coach" | "client">("coach");

  const viewMeta = useMemo(() => {
    if (view === "signup") {
      return {
        eyebrow: "Build your roster",
        title: "Create a Traingrid identity",
        description: "Coach and client onboarding map directly to the backend register endpoints.",
      };
    }

    if (view === "forgot") {
      return {
        eyebrow: "Recovery flow",
        title: "Reset your access",
        description: "The UI is ready even though the backend reset flow is not implemented yet.",
      };
    }

    if (view === "oauth") {
      return {
        eyebrow: "Provider auth",
        title: `${selectedProvider} handoff flow`,
        description: "A full OAuth experience shell, ready to connect once providers are added.",
      };
    }

    return {
      eyebrow: "Secure access",
      title: "Sign in to Traingrid",
      description: "Use the live coach or client auth endpoints already exposed by the backend.",
    };
  }, [selectedProvider, view]);

  const handleLogin = async (payload: LoginPayload) => {
    await login(payload);
  };

  const handleSignup = async (payload: SignupPayload) => {
    await signup(payload);
  };

  const launchGoogleOAuth = () => {
    window.location.href = `${env.apiBaseUrl}/auth/google?role=${loginRole}`;
  };

  return (
    <main className="auth-shell">
      <section className="brand-panel">
        <div className="brand-copy">
          <span className="pill">Traingrid MVP</span>
          <h2>Coach operations and client onboarding in one focused workspace.</h2>
          <p>
            The frontend now supports backend-backed coach and client auth, persistent sessions, and
            a polished OAuth UI path that can be wired to Google, Apple, GitHub, or LinkedIn later.
          </p>
        </div>
        <div className="feature-list">
          <article>
            <strong>Native auth</strong>
            <span>Separate login and signup mapping for coach and client roles.</span>
          </article>
          <article>
            <strong>OAuth preview</strong>
            <span>Provider UX, consent steps, and callback-ready experience shell.</span>
          </article>
          <article>
            <strong>Session persistence</strong>
            <span>Tokens and profile are cached locally so refreshes keep the user signed in.</span>
          </article>
        </div>
      </section>

      <section className="auth-panel">
        <AuthHeader {...viewMeta} />

        {view === "login" ? (
          <>
            <LoginForm
              role={loginRole}
              onRoleChange={setLoginRole}
              onSubmit={handleLogin}
              onForgotPassword={() => setView("forgot")}
            />
            {oauthError ? (
              <p className="form-error">Google sign-in failed: {oauthError.replaceAll("_", " ")}.</p>
            ) : null}
            <SocialLoginButtons
              onSelect={(provider) => {
                if (provider === "google") {
                  launchGoogleOAuth();
                  return;
                }

                setSelectedProvider(provider.charAt(0).toUpperCase() + provider.slice(1));
                setView("oauth");
              }}
            />
            <p className="switch-copy">
              Need an account?
              <button type="button" className="text-button inline" onClick={() => setView("signup")}>
                Create one
              </button>
            </p>
          </>
        ) : null}

        {view === "signup" ? (
          <>
            <SignupPage onSubmit={handleSignup} />
            <p className="switch-copy">
              Already have an account?
              <button type="button" className="text-button inline" onClick={() => setView("login")}>
                Log in
              </button>
            </p>
          </>
        ) : null}

        {view === "forgot" ? <ForgotPasswordPage onBack={() => setView("login")} /> : null}
        {view === "oauth" ? (
          <VerifyOTPPage provider={selectedProvider} onBack={() => setView("login")} />
        ) : null}
      </section>
    </main>
  );
}

export function AuthGate() {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return <main className="loading-state">Restoring your session...</main>;
  }

  return isAuthenticated ? <DashboardHome /> : <AuthShell />;
}
