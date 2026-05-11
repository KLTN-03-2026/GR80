// filepath: src/features/menu/menuSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchMenus = createAsyncThunk('menu/fetchMenus', async (_, { rejectWithValue }) => {
  try {
    const response = await api.getMenus();
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    items: [],
    loading: false,
    error: null,
    categories: [],
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenus.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenus.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data || action.payload;
      })
      .addCase(fetchMenus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Lỗi tải menu';
      });
  },
});

export const { clearError } = menuSlice.actions;
export default menuSlice.reducer;