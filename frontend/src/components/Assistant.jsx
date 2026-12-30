import { useState } from 'react';
import api, { getError } from '../api/axios.js';

export default function Assistant() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAnswer('');
    try {
      const { data } = await api.post('/assistant', { question });
      setAnswer(data.answer);
    } catch (error) {
      setAnswer(getError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card form">
      <h3>Assistant du club (Gemini)</h3>
      <form className="row" onSubmit={ask}>
        <input value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={300}
          placeholder="Quel est le prochain bootcamp ?" required />
        <button className="btn accent" disabled={loading}>{loading ? 'Réflexion...' : 'Demander'}</button>
      </form>
      {answer && <p>{answer}</p>}
    </section>
  );
}