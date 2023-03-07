import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tokenIndex: 0,
  amount: '0',
  receive: '0',
  allowance: '0',
  errorMsg: '',
};

const reducers = {
  setTokenIndex: (state, action) => ({
    ...state,
    tokenIndex: action.payload,
  }),
  setAmount: (state, action) => ({
    ...state,
    amount: action.payload,
  }),
  setReceive: (state, action) => ({
    ...state,
    receive: action.payload,
  }),
  setAllowance: (state, action) => ({
    ...state,
    allowance: action.payload,
  }),
  setErrorMsg: (state, action) => ({
    ...state,
    errorMsg: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawerDeposit',
  initialState,
  reducers,
});
