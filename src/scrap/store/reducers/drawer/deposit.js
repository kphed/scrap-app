import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tokenIndex: 0,
  amount: '0',
  balance: '0',
  allowance: '0',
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
  setBalance: (state, action) => ({
    ...state,
    balance: action.payload,
  }),
  setAllowance: (state, action) => ({
    ...state,
    allowance: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawerDeposit',
  initialState,
  reducers,
});
