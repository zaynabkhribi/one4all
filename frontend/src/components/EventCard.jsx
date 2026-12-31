import { Link } from 'react-router-dom';

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export default function EventCard({ event }) {
  const places = event.capacity - event.participants.length;

  return (
    <article className="card event-card">
      {event.imageUrl ? (
        <img src={event.imageUrl} alt={event.title} className="cover" />
      ) : (
        <div className="cover placeholder">{event.type}</div>
      )}
      <div className="card-body">
        <span className="badge">{event.type}</span>
        <h3>{event.title}</h3>
        {event.club && <p><strong>Club :</strong> {event.club}</p>}
        {event.trainer && <p><strong>Formateur :</strong> {event.trainer}</p>}
        <p className="muted">{formatDate(event.date)} · {event.location}</p>
        <p className="muted">{places > 0 ? `${places} places restantes` : 'Complet'}</p>
        <Link to={`/evenements/${event._id}`} className="btn">Voir les détails</Link>
      </div>
    </article>
  );
}
