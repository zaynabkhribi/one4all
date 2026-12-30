import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import api, { getError } from '../api/axios.js';
import { updateUser } from '../store/authSlice.js';
import { formatDate } from '../components/EventCard.jsx';
import Assistant from '../components/Assistant.jsx';

export default function Profile() {
  const dispatch = useDispatch();
  const [data, setData] = useState(null);
  const [form, setForm] = useState({ name: '', password: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/users/me')
      .then((res) => {
        setData(res.data);
        setForm({ name: res.data.user.name, password: '' });
      })
      .catch((error) => setMessage(getError(error)));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/me', form);
      dispatch(updateUser(res.data));
      setData({ ...data, user: res.data });
      setForm({ ...form, password: '' });
      setMessage('Profil mis à jour');
    } catch (error) {
      setMessage(getError(error));
    }
  };

  if (!data) return <p>{message || 'Chargement...'}</p>;
  const { user, card, events } = data;

  return (
    <>
      <h1>Bonjour {user.name}</h1>
      <div className="grid two">
        {card && (
          <section className="member-card">
            <p className="logo">One<span>4</span>All</p>
            <h2>{user.name}</h2>
            <p>{card.number}</p>
            <p>Membre depuis le {formatDate(card.joinedAt)}</p>
            <span className="badge">{card.status}</span>
          </section>
        )}
        <form className="card form" onSubmit={submit}>
          <h3>Modifier mon profil</h3>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input type="password" placeholder="Nouveau mot de passe (facultatif)" minLength={6}
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn">Enregistrer</button>
          {message && <p>{message}</p>}
        </form>
      </div>

      <h2>Mes événements</h2>
      {events.length === 0 && <p>Vous n’êtes inscrit à aucun événement. <Link to="/evenements">Parcourir</Link></p>}
      <ul className="list">
        {events.map((e) => (
          <li key={e._id} className="card">
            <Link to={`/evenements/${e._id}`}>{e.title}</Link> · {formatDate(e.date)}
          </li>
        ))}
      </ul>

      <Assistant />
    </>
  );
}