import { useState } from 'react';

const EMPTY = { title: '', description: '', type: 'workshop', date: '', location: '', capacity: 50, imageUrl: '', club: '', trainer: '' };

// Formulaire contrôlé, utilisé pour créer et pour modifier
export default function EventForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? { ...EMPTY, ...initial, date: initial.date.slice(0, 10) } : EMPTY);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const saved = await onSubmit(form);
    if (saved && !initial) setForm(EMPTY);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h3>{initial ? 'Modifier l’événement' : 'Nouvel événement'}</h3>
      <input name="title" placeholder="Titre" value={form.title} onChange={change} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={change} required />
      <select name="type" value={form.type} onChange={change}>
        <option value="workshop">Workshop</option>
        <option value="bootcamp">Bootcamp</option>
        <option value="congres">Congrès</option>
        <option value="autre">Autre</option>
      </select>
      <input name="club" list="clubs" placeholder="Club organisateur (ex : IEEE)" value={form.club} onChange={change} required />
      <datalist id="clubs">
        <option value="IEEE" />
        <option value="ACM" />
        <option value="Microsoft" />
      </datalist>
      <input name="trainer" placeholder="Formateur" value={form.trainer} onChange={change}
        required={form.type === 'workshop' || form.type === 'bootcamp'} />
      <input type="date" name="date" value={form.date} onChange={change} required />
      <input name="location" placeholder="Lieu" value={form.location} onChange={change} required />
      <input type="number" min="1" name="capacity" value={form.capacity} onChange={change} />
      <input type="url" name="imageUrl" placeholder="Lien de la photo (https://...)" value={form.imageUrl} onChange={change} />
      <div className="row">
        <button className="btn">{initial ? 'Enregistrer' : 'Ajouter'}</button>
        {initial && <button type="button" className="btn ghost" onClick={onCancel}>Annuler</button>}
      </div>
    </form>
  );
}
