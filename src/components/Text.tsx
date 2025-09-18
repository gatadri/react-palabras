type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function Text({ value, onChange }: Props) {
  return (
    <div>
      <label style={{ display: "block", fontWeight: 600, marginBottom: 8 }}>
        Texto:
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Pega o escribe el texto aquí…"
        rows={8}
        style={{ width: "100%", borderRadius: 8, padding: 12 }}
      />
    </div>
  );
}
