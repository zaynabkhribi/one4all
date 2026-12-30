import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { getError } from '../api/axios.js';
import { loginSuccess } from '../store/authSlice.js';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      dispatch(loginSuccess(data));
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <form className="card form auth" onSubmit={submit}>
      <h1>Connexion</h1>
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
      <input type="password" name="password" placeholder="Mot de passe" value={form.password} onChange={change} required />
      {error && <p className="error">{error}</p>}
      <button className="btn accent">Se connecter</button>
      <p>Pas encore membre ? <Link to="/inscription">Créer un compte</Link></p>
    </form>
  );
}