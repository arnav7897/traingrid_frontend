const providers = [
  { key: "google", label: "Google", tone: "Live" },
  { key: "apple", label: "Apple", tone: "Private" },
  { key: "github", label: "GitHub", tone: "Technical" },
  { key: "linkedin", label: "LinkedIn", tone: "Professional" },
];

type SocialLoginButtonsProps = {
  onSelect: (provider: string) => void;
};

export function SocialLoginButtons({ onSelect }: SocialLoginButtonsProps) {
  return (
    <div className="social-section">
      <div className="divider">
        <span>Or continue with a provider</span>
      </div>
      <div className="social-grid">
        {providers.map((provider) => (
          <button
            key={provider.key}
            type="button"
            className="social-button"
            onClick={() => onSelect(provider.key)}
          >
            <span>{provider.label}</span>
            <small>{provider.tone}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
