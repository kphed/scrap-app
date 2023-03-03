import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  amount: '0',
  receive: '0',
  errorMsg: '',
};

const reducers = {
  setAmount: (state, action) => ({
    ...state,
    amount: action.payload,
  }),
  setReceive: (state, action) => ({
    ...state,
    receive: action.payload,
  }),
  setErrorMsg: (state, action) => ({
    ...state,
    errorMsg: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawerRedeem',
  initialState,
  reducers,
});
