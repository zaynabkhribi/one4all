import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api, { getError } from '../api/axios.js';
import { fetchEvents } from '../store/eventsSlice.js';
import EventForm from '../components/EventForm.jsx';
import { formatDate } from '../components/EventCard.jsx';

const EMPTY_WORKSHOP = { title: '', speaker: '', startTime: '', room: '', event: '' };

export default function Admin() {
  const dispatch = useDispatch();
  const events = useSelector((state) => state.events.items);
  const currentUser = useSelector((state) => state.auth.user);
  const [members, setMembers] = useState([]);
  const [workshops, setWorkshops] = useState([]);
  const [editing, setEditing] = useState(null);
  const [workshop, setWorkshop] = useState(EMPTY_WORKSHOP);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    dispatch(fetchEvents());
    try {
      const [m, w] = await Promise.all([api.get('/users'), api.get('/workshops')]);
      setMembers(m.data);
      setWorkshops(w.data);
    } catch (error) {
      setMessage(getError(error));
    }
  }, [dispatch]);

  useEffect(() => {
    load();
  }, [load]);

  const run = async (action, success) => {
    try {
      await action();
      await load();
      setMessage(success);
      return true;
    } catch (error) {
      setMessage(getError(error));
      return false;
    }
  };

  const saveEvent = async (form) => {
    const saved = await run(
      () => (editing ? api.put(`/events/${editing._id}`, form) : api.post('/events', form)),
      'Événement enregistré'
    );
    if (saved) setEditing(null);
    return saved;
  };

  const addWorkshop = async (e) => {
    e.preventDefault();
    const saved = await run(() => api.post('/workshops', workshop), 'Atelier ajouté');
    if (saved) setWorkshop(EMPTY_WORKSHOP);
  };

  const changeWorkshop = (e) => setWorkshop({ ...workshop, [e.target.name]: e.target.value });

  const confirmRun = (question, action) => {
    if (window.confirm(question)) run(action, 'Suppression effectuée');
  };

  return (
    <>
      <h1>Administration</h1>
      {message && <p className="notice">{message}</p>}

      <div className="grid two">
        <EventForm key={editing?._id || 'new'} initial={editing} onSubmit={saveEvent} onCancel={() => setEditing(null)} />

        <form className="card form" onSubmit={addWorkshop}>
          <h3>Nouvel atelier</h3>
          <select name="event" value={workshop.event} onChange={changeWorkshop} required>
            <option value="">Choisir un événement</option>
            {events.map((ev) => <option key={ev._id} value={ev._id}>{ev.title}</option>)}
          </select>
          <input name="title" placeholder="Titre" value={workshop.title} onChange={changeWorkshop} required />
          <input name="speaker" placeholder="Formateur de l’atelier" value={workshop.speaker} onChange={changeWorkshop} required />
          <input type="time" name="startTime" value={workshop.startTime} onChange={changeWorkshop} required />
          <input name="room" placeholder="Salle" value={workshop.room} onChange={changeWorkshop} />
          <button className="btn">Ajouter</button>
        </form>
      </div>

      <h2>Événements</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Titre</th><th>Club</th><th>Formateur</th><th>Date</th><th>Inscrits</th><th>Actions</th></tr></thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev._id}>
                <td>{ev.title}</td>
                <td>{ev.club || '-'}</td>
                <td>{ev.trainer || '-'}</td>
                <td>{formatDate(ev.date)}</td>
                <td>{ev.participants.length} / {ev.capacity}</td>
                <td className="row">
                  <button className="btn ghost" onClick={() => { setEditing(ev); window.scrollTo(0, 0); }}>Modifier</button>
                  <button className="btn danger" onClick={() => confirmRun(`Supprimer ${ev.title} ?`, () => api.delete(`/events/${ev._id}`))}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Ateliers</h2>
      <ul className="list">
        {workshops.map((w) => (
          <li key={w._id} className="card row between">
            <span>{w.startTime} · {w.title} ({w.event?.title})</span>
            <button className="btn danger" onClick={() => confirmRun(`Supprimer ${w.title} ?`, () => api.delete(`/workshops/${w._id}`))}>Supprimer</button>
          </li>
        ))}
      </ul>

      <h2>Membres</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Nom</th><th>Email</th><th>Carte</th><th>Rôle</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {members.filter((c) => c.user).map((c) => {
              const self = c.user._id === currentUser._id;
              const update = (body) => run(() => api.put(`/users/${c.user._id}`, body), 'Membre mis à jour');
              return (
                <tr key={c._id}>
                  <td>{c.user.name}</td>
                  <td>{c.user.email}</td>
                  <td>{c.number}</td>
                  <td>
                    <select value={c.user.role} disabled={self} onChange={(e) => update({ role: e.target.value })}>
                      <option value="membre">membre</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <select value={c.status} disabled={self} onChange={(e) => update({ status: e.target.value })}>
                      <option value="active">active</option>
                      <option value="suspendue">suspendue</option>
                    </select>
                  </td>
                  <td>
                    {!self && <button className="btn danger" onClick={() => confirmRun(`Supprimer ${c.user.name} ?`, () => api.delete(`/users/${c.user._id}`))}>Supprimer</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
