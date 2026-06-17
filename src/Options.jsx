import { useState } from "react";
import { supabase } from './lib/supabaseClient'

export function Card({ options, prompt, onAccept, onEdit }) {
  return (
    <div className="card">
      <div className="card__icon">🍪</div>
      <div>
        <h2>Datenschutz &amp; Cookies</h2>
        <p className="card__prompt" style={{ marginTop: '0.5rem' }}>{prompt}</p>
      </div>
      <div className="card__actions">
        <button className="btn btn--ghost" onClick={onEdit}>
          Anpassen
        </button>
        <button className="btn btn--primary" onClick={onAccept}>
          Alle akzeptieren
        </button>
      </div>
    </div>
  );
}

export function Edit({ options, user, onSubmit, onAcceptAll }) {
  return (
    <div className="edit-panel">
      <div className="edit-panel__header">
        <h2>Cookies &amp; Richtlinien</h2>
        <h3>Mit dem Akzeptieren der folgenden Punkte gibst du uns Einblick in deine Daten.</h3>
      </div>
      <Options
        options={options}
        user={user}
        onSubmit={onSubmit}
        onAcceptAll={onAcceptAll}
      />
    </div>
  );
}

export function Options({ options, user, onSubmit, onAcceptAll }) {
    const [selected, setSelected] = useState(options.map(o => o.id));

  function toggle(id) {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  async function onSelected() {
    const row = { id: user.id };
    for (let i = 0; i < 10; i++) {
      row[`option${i + 1}`] = selected.includes(options[i]?.id) ?? false;
    }
    const { error } = await supabase.from('useroptions').insert(row);
    if (error) { console.error(error); return; }
    onSubmit();
  }

  return (
    <>
      <ul className="options-list">
        {options.map(o => (
          <li key={o.id}>
            <Option
              text={o.text}
              checked={selected.includes(o.id)}
              onChange={() => toggle(o.id)}
            />
          </li>
        ))}
      </ul>
      <div className="edit-panel__actions">
        <button className="btn btn--ghost" onClick={onSelected}>
          Auswahl übernehmen
        </button>
        <button className="btn btn--primary" onClick={onAcceptAll}>
          Alle akzeptieren
        </button>
      </div>
    </>
  );
}

export function Option({ text, onChange, checked }) {
  return (
    <label className={`option-item${checked ? ' option-item--checked' : ''}`}>
      <input
        type="checkbox"
        className="custom-checkbox"
        checked={checked}
        onChange={onChange}
      />
      <span className="option-item__text">{text}</span>
    </label>
  );
}
