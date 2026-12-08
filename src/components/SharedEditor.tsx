type SharedEditorProps = {
  kind: "observations" | "frequencies";
  drafts: readonly string[];
  onChange: (index: number, value: string) => void;
  onBlur: (index: number) => void;
  onReset: () => void;
  presets?: readonly { label: string; active: boolean; apply: () => void }[];
};

export function SharedEditor({ kind, drafts, onChange, onBlur, onReset, presets }: SharedEditorProps) {
  const observations = kind === "observations";
  const subject = observations ? "observações" : "frequências";
  return (
    <details className="local-editor">
      <summary>Editar {subject} nesta atividade</summary>
      <p className="local-editor-note">Os dados são compartilhados com as outras atividades que utilizam {observations ? "as 15 observações" : "a distribuição discreta"}.</p>
      {presets && (
        <div className="preset-buttons" role="group" aria-label="Exemplos locais de distribuição">
          {presets.map((preset) => (
            <button key={preset.label} type="button" aria-pressed={preset.active} onClick={preset.apply}>{preset.label}</button>
          ))}
        </div>
      )}
      <div className="local-editor-grid">
        {drafts.map((draft, index) => (
          <label className="value-control" key={index}>
            <span>{observations ? "Valor" : "Frequência do valor"} {index + 1}</span>
            <input type="number" min="0" max={observations ? 60 : 30} step={observations ? "0.5" : "1"} value={draft}
              onChange={(event) => onChange(index, event.currentTarget.value)}
              onBlur={() => onBlur(index)} />
          </label>
        ))}
      </div>
      <button type="button" className="reset-data" onClick={onReset}>Restaurar {subject} iniciais</button>
    </details>
  );
}
