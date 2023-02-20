import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  token: null,
  amount: 0,
};

const reducers = {
  setIsLoading: (state, action) => ({
    ...state,
    isLoading: action.payload,
  }),
  setToken: (state, action) => ({
    ...state,
    token: action.payload,
  }),
  setAmount: (state, action) => ({
    ...state,
    amount: action.payload,
  }),
};

export default createSlice({
  name: 'deposit',
  initialState,
  reducers,
});
