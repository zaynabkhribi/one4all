import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchEvents } from '../store/eventsSlice.js';
import EventCard from '../components/EventCard.jsx';

export default function Home() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.events);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  const upcoming = items.filter((e) => new Date(e.date) >= new Date()).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <h1>Un club, tous les étudiants</h1>
        <p>Découvrez les workshops, bootcamps et congrès du club et inscrivez-vous en un clic.</p>
        <div className="row center">
          <Link to="/evenements" className="btn accent">Voir les événements</Link>
          {!user && <Link to="/inscription" className="btn ghost">Devenir membre</Link>}
        </div>
      </section>

      <h2>Prochains événements</h2>
      <div className="grid">
        {upcoming.map((event) => <EventCard key={event._id} event={event} />)}
      </div>
    </>
  );
}