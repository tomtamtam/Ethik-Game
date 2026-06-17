import { useState } from "react";
import { supabase } from './lib/supabaseClient.js'

export function Input({ user, pop }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');

  async function setDN(date, name) {
    const { error } = await supabase
      .from('users')
      .update({ name, date })
      .eq('id', user.id);
    if (error) console.error(error);
  }

  const isReady = name.trim() !== '' && date !== '';

  return (
    <div className="input-screen">
      <div className="input-card">
        <div>
          <h2>Persönliche Angaben</h2>
          <h3 style={{ marginTop: '0.25rem' }}>
            Bitte gib deinen Namen und Geburtstag ein, um fortzufahren.
          </h3>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="input-name">Dein Name</label>
          <input
            id="input-name"
            className="text-input"
            type="text"
            placeholder="Vorname Nachname"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="input-date">Geburtstag</label>
          <input
            id="input-date"
            className="text-input"
            type="date"
            max="2026-12-31"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <button
          className="btn btn--primary btn--full"
          disabled={!isReady}
          onClick={() => { setDN(date, name); pop(); }}
        >
          Weiter →
        </button>
      </div>
    </div>
  );
}
