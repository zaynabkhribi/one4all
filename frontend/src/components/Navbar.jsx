import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false); // menu mobile
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">One<span>4</span>All</Link>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/evenements">Événements</NavLink>
        {user && <NavLink to="/profil">Mon profil</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Administration</NavLink>}
        <button className="btn ghost" onClick={toggleTheme}>
          {theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
        </button>
        {user ? (
          <button className="btn" onClick={handleLogout}>Déconnexion</button>
        ) : (
          <NavLink to="/connexion" className="btn">Connexion</NavLink>
        )}
      </nav>
    </header>
  );
}