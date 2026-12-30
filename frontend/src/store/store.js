import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import eventsReducer from './eventsSlice.js';

export const store = configureStore({
  reducer: { auth: authReducer, events: eventsReducer },
});

// Sauvegarde la session à chaque changement
store.subscribe(() => {
  try {
    localStorage.setItem('one4all_auth', JSON.stringify(store.getState().auth));
  } catch {
    // stockage indisponible : la session dure seulement jusqu'au rechargement
  }
});