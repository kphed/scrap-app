import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  token: null,
  amount: '0',
  amountError: '',
  balances: {},
  allowances: {},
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
  setBalance: (state, action) => ({
    ...state,
    balances: {
      ...state.balances,
      [action.payload.token]: action.payload.balance,
    },
  }),
  setAllowance: (state, action) => ({
    ...state,
    allowances: {
      ...state.allowances,
      [action.payload.token]: action.payload.allowance,
    },
  }),
  setAmountError: (state, action) => ({
    ...state,
    amountError: action.payload,
  }),
};

export default createSlice({
  name: 'deposit',
  initialState,
  reducers,
});
