import { createSlice } from '@reduxjs/toolkit';

// La session est relue depuis localStorage au démarrage
function loadSession() {
  try {
    return JSON.parse(localStorage.getItem('one4all_auth')) || { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: loadSession(),
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
});

export const { loginSuccess, updateUser, logout } = authSlice.actions;
export default authSlice.reducer;