type VerifyOTPPageProps = {
  provider: string;
  onBack: () => void;
};

export function VerifyOTPPage({ provider, onBack }: VerifyOTPPageProps) {
  return (
    <section className="support-card oauth-card">
      <span className="pill">OAuth preview</span>
      <h3>{provider} sign-in</h3>
      <p>
        This provider flow is intentionally UI-only today. The backend currently supports native
        coach and client auth, so this screen shows the approval step and account handoff pattern we
        can connect to real OAuth callbacks later.
      </p>

      <div className="oauth-steps">
        <div>
          <strong>1</strong>
          <span>Select provider</span>
        </div>
        <div>
          <strong>2</strong>
          <span>Consent and redirect</span>
        </div>
        <div>
          <strong>3</strong>
          <span>Role mapping and session issue</span>
        </div>
      </div>

      <button type="button" className="secondary-button" onClick={onBack}>
        Back to auth
      </button>
    </section>
  );
}
