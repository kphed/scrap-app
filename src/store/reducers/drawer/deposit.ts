import { createSlice } from '@reduxjs/toolkit';

interface DrawerDepositState {
  tokenIndex: number;
  amount: string;
  receive: string;
  allowance: string;
  errorMsg: string;
}

const initialState: DrawerDepositState = {
  tokenIndex: 0,
  amount: '0',
  receive: '0',
  allowance: '0',
  errorMsg: '',
};

const reducers = {
  setTokenIndex: (state: DrawerDepositState, action: { payload: number }) => ({
    ...state,
    tokenIndex: action.payload,
  }),
  setAmount: (state: DrawerDepositState, action: { payload: string }) => ({
    ...state,
    amount: action.payload,
  }),
  setReceive: (state: DrawerDepositState, action: { payload: string }) => ({
    ...state,
    receive: action.payload,
  }),
  setAllowance: (state: DrawerDepositState, action: { payload: string }) => ({
    ...state,
    allowance: action.payload,
  }),
  setErrorMsg: (state: DrawerDepositState, action: { payload: string }) => ({
    ...state,
    errorMsg: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'depositDrawer',
  initialState,
  reducers,
});
