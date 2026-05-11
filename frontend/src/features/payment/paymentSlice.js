// filepath: src/features/payment/paymentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const createPayment = createAsyncThunk('payment/createPayment', async (data, { rejectWithValue }) => {
  try {
    const response = await api.createPayment(data);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const paymentSlice = createSlice({
  name: 'payment',
  initialState: {
    paymentUrl: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearPayment: (state) => {
      state.paymentUrl = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPayment.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.paymentUrl = action.payload.paymentUrl;
      })
      .addCase(createPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Tạo thanh toán thất bại';
      });
  },
});

export const { clearPayment, clearError } = paymentSlice.actions;
export default paymentSlice.reducer;