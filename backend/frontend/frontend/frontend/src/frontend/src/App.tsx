import { useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';;

const elements = ['Fe', 'C', 'Si', 'Co', 'Ni', 'Al', 'Cr', 'Mo', 'B', 'Cu'];

function App() {
  const [name, setName] = useState('My Iron Alloy');
  const [composition, setComposition] = useState<Record<string, number>>({
    Fe: 90, C: 1, Si: 2, Co: 2, Ni: 2, Al: 1, Cr: 1, Mo: 1, B: 0, Cu: 0
  });
  const [message, setMessage] = useState('');

  const total = Object.values(composition).reduce((a, b) => a + b, 0);

  async function saveAlloy() {
    try {
      const response = await fetch(`${API}/api/alloys`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, composition })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Error');
      setMessage('Experiment saved: ' + data.id);
    } catch (error) {
      setMessage('Server connection error. Backend is not running.');
    }
  }

  return (
    <main className="container">
      <header>
        <div className="logo">⚛ FERROLAB AI</div>
        <span className="status">VIRTUAL MATERIALS LAB</span>
      </header>

      <section className="hero">
        <p className="eyebrow">MATERIALS DISCOVERY PLATFORM</p>
        <h1>Design the <span>Future</span><br />of Iron Alloys.</h1>
        <p>Virtual laboratory for designing and recording iron-based alloy compositions.</p>
      </section>

      <section className="panel">
        <h2>Alloy Composition Designer</h2>
        <label>Experiment name</label>
        <input value={name} onChange={e => setName(e.target.value)} />

        <div className="elements">
          {elements.map(element => (
            <div className="element" key={element}>
              <label>{element}</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={composition[element]}
                onChange={e => setComposition({
                  ...composition,
                  [element]: Number(e.target.value)
                })}
              />
            </div>
          ))}
        </div>

        <div className="total">
          <span>Total composition</span>
          <strong>{total.toFixed(2)}%</strong>
        </div>

        <button disabled={Math.abs(total - 100) > 0.01} onClick={saveAlloy}>
          Save Experiment →
        </button>

        {message && <p className="message">{message}</p>}
      </section>

      <section className="notice">
        <h3>Scientific note</h3>
        <p>Composition validation does not prove phase stability or magnetic properties. Experimental validation and reliable scientific datasets are required.</p>
      </section>

      <footer>FERROLAB AI · MATERIALS RESEARCH PLATFORM</footer>
    </main>
  );
}

export default App;
