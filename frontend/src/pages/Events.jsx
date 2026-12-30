import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEvents } from '../store/eventsSlice.js';
import EventCard from '../components/EventCard.jsx';

export default function Events() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.events);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const visible = items.filter(
    (e) => e.title.toLowerCase().includes(search.toLowerCase()) && (!type || e.type === type)
  );

  return (
    <>
      <h1>Événements</h1>
      <div className="row filters">
        <input placeholder="Rechercher un événement" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Tous les types</option>
          <option value="workshop">Workshop</option>
          <option value="bootcamp">Bootcamp</option>
          <option value="congres">Congrès</option>
          <option value="autre">Autre</option>
        </select>
      </div>

      {loading && <p>Chargement...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>Aucun événement trouvé.</p>}
      <div className="grid">
        {visible.map((event) => <EventCard key={event._id} event={event} />)}
      </div>
    </>
  );
}