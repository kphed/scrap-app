import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  token: null,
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
};

export default createSlice({
  name: 'deposit',
  initialState,
  reducers,
});
