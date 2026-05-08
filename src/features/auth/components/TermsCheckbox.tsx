type TermsCheckboxProps = {
  checked: boolean;
  onChange: (nextValue: boolean) => void;
};

export function TermsCheckbox({ checked, onChange }: TermsCheckboxProps) {
  return (
    <label className="terms-checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>
        I agree to the terms, privacy policy, and responsible coaching guidelines.
      </span>
    </label>
  );
}
