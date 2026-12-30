import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import api, { getError } from '../api/axios.js';
import { loginSuccess } from '../store/authSlice.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      dispatch(loginSuccess(data));
      navigate('/profil');
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <form className="card form auth" onSubmit={submit}>
      <h1>Inscription</h1>
      <input name="name" placeholder="Nom complet" value={form.name} onChange={change} required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
      <input type="password" name="password" placeholder="Mot de passe (6 caractères min.)" minLength={6}
        value={form.password} onChange={change} required />
      {error && <p className="error">{error}</p>}
      <button className="btn accent">Créer mon compte</button>
      <p>Déjà membre ? <Link to="/connexion">Se connecter</Link></p>
    </form>
  );
}