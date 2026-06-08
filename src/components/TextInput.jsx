export default function TextInput({ value, onChange }) {
  return (
    <div className="text-input-section">
      <label htmlFor="text-input" className="text-input-label">
        Type your text
      </label>
      <textarea
        id="text-input"
        className="text-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Hello World / നമസ്കാരം / مرحبا — type in English, Malayalam or Arabic..."
        rows={3}
        autoFocus
      />
    </div>
  );
}
