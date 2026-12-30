import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api, { getError } from '../api/axios.js';

export const fetchEvents = createAsyncThunk('events/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/events');
    return data;
  } catch (error) {
    return rejectWithValue(getError(error));
  }
});

const eventsSlice = createSlice({
  name: 'events',
  initialState: { items: [], loading: false, error: '' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default eventsSlice.reducer;