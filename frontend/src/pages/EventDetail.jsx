import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getError } from '../api/axios.js';
import { formatDate } from '../components/EventCard.jsx';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [data, setData] = useState(null);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api.get(`/events/${id}`);
      setData(res.data);
    } catch (error) {
      setMessage(getError(error));
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  // Exécute une action puis recharge la page
  const run = async (action) => {
    setMessage('');
    try {
      await action();
      await load();
    } catch (error) {
      setMessage(getError(error));
    }
  };

  if (!data) return <p>{message || 'Chargement...'}</p>;

  const { event, workshops, reviews } = data;
  const joined = event.participants.some((p) => p._id === user._id);

  const sendReview = (e) => {
    e.preventDefault();
    run(async () => {
      await api.post('/reviews', { event: id, rating: Number(rating), comment });
      setComment('');
    });
  };

  return (
    <>
      <button className="btn ghost" onClick={() => navigate(-1)}>Retour</button>
      <article className="card">
        {event.imageUrl && <img src={event.imageUrl} alt={event.title} className="cover large" />}
        <div className="card-body">
          <span className="badge">{event.type}</span>
          <h1>{event.title}</h1>
          <p className="muted">{formatDate(event.date)} · {event.location}</p>
          {event.club && <p><strong>Club :</strong> {event.club}</p>}
          {event.trainer && <p><strong>Formateur :</strong> {event.trainer}</p>}
          <p>{event.description}</p>
          <p className="muted">Inscrits : {event.participants.length} sur {event.capacity} places</p>
          {joined ? (
            <button className="btn ghost" onClick={() => run(() => api.delete(`/events/${id}/register`))}>
              Annuler mon inscription
            </button>
          ) : (
            <button className="btn accent" disabled={event.participants.length >= event.capacity}
              onClick={() => run(() => api.post(`/events/${id}/register`))}>
              S’inscrire
            </button>
          )}
          {message && <p className="error">{message}</p>}
        </div>
      </article>

      <h2>Ateliers</h2>
      {workshops.length === 0 && <p className="muted">Aucun atelier pour le moment.</p>}
      <ul className="list">
        {workshops.map((w) => (
          <li key={w._id} className="card">
            <strong>{w.startTime}</strong> {w.title} · {w.speaker} {w.room && `· salle ${w.room}`}
          </li>
        ))}
      </ul>

      <h2>Participants</h2>
      <p>{event.participants.map((p) => p.name).join(', ') || 'Soyez le premier inscrit.'}</p>

      <h2>Avis</h2>
      {joined && !reviews.some((r) => r.author?._id === user._id) && (
        <form className="card form" onSubmit={sendReview}>
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} sur 5</option>)}
          </select>
          <textarea placeholder="Votre avis" value={comment} maxLength={500} onChange={(e) => setComment(e.target.value)} />
          <button className="btn">Publier</button>
        </form>
      )}
      <ul className="list">
        {reviews.map((r) => (
          <li key={r._id} className="card">
            <strong>{r.author?.name}</strong> <span className="stars">{'★'.repeat(r.rating)}</span>
            <p>{r.comment}</p>
            {(r.author?._id === user._id || user.role === 'admin') && (
              <button className="btn danger" onClick={() => run(() => api.delete(`/reviews/${r._id}`))}>Supprimer</button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
