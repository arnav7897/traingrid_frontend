type ForgotPasswordPageProps = {
  onBack: () => void;
};

export function ForgotPasswordPage({ onBack }: ForgotPasswordPageProps) {
  return (
    <section className="support-card">
      <h3>Password recovery</h3>
      <p>
        The backend does not expose password reset endpoints yet, so this screen is UI-only for
        now. Once reset APIs land, we can wire email or OTP recovery here without changing the
        overall flow.
      </p>
      <button type="button" className="secondary-button" onClick={onBack}>
        Back to login
      </button>
    </section>
  );
}
