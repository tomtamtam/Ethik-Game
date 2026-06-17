import { useEffect, useState } from "react";
import { supabase } from './lib/supabaseClient'
import { Card, Edit } from './Options.jsx'
import { Input } from './Input.jsx'
import './index.css'

function App() {
  const [options, setOptions] = useState([]);
  const [accepted, setAccepted] = useState(false);
  const [edit, setEdit] = useState(false);
  const [user, setUser] = useState(null);
  const [finished, setFinished] = useState(false);

  const prompt =
    'Diese Seite verwendet Cookies und eine Datenschutzrichtlinie. ' +
    'Bitte stimme der Verwendung zu oder passe deine Einstellungen an.';

  useEffect(() => {
    getOptions();
    getUser();
  }, []);

  async function getOptions() {
    const { data, error } = await supabase.from('options').select();
    if (error) { console.error(error); return; }
    setOptions(data);
  }

  async function getUser() {
    const a = BigInt(Math.floor(Math.random() * 0xFFFFFFFF)).toString();
    const { data, error } = await supabase
      .from('users')
      .insert({ name: a })
      .select('id');
    if (error) { console.error(error); return; }
    setUser(data[0]);
  }

  async function onAccept() {
    setAccepted(true);
    const row = { id: user.id };
    for (let i = 0; i < 10; i++) row[`option${i + 1}`] = true;
    const { error } = await supabase.from('useroptions').insert(row);
    if (error) console.error(error);
  }

  function onEdit() { setEdit(true); }

  function onSubmitEdit() {
    setAccepted(true);
    setEdit(false);
  }

  if (finished) {
    return (
      <div className="finished-screen">
        <div className="finished-card">
          <div className="finished-card__icon">🔒</div>
          <p className="finished-card__title">Eingabe abgeschlossen</p>
          <p className="finished-card__body">
            STOP! Warte auf weitere Anweisungen an der Tafel.
          </p>
        </div>
      </div>
    );
  }

  if (accepted) {
    return <Input user={user} pop={() => setFinished(true)} />;
  }

  return (
    <>
      <h1 className="app-title">Ethik &amp; Datensicherheit</h1>
      <div className="overlay">
        {!edit
          ? <Card prompt={prompt} options={options} onAccept={onAccept} onEdit={onEdit} />
          : <Edit options={options} user={user} onSubmit={onSubmitEdit} onAcceptAll={onAccept} />
        }
      </div>
    </>
  );
}

export default App;
