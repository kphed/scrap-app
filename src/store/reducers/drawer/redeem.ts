import { createSlice } from '@reduxjs/toolkit';

interface DrawerRedeemState {
  amount: string;
  receive: string;
  errorMsg: string;
}

const initialState: DrawerRedeemState = {
  amount: '0',
  receive: '0',
  errorMsg: '',
};

const reducers = {
  setAmount: (state: DrawerRedeemState, action: { payload: string }) => ({
    ...state,
    amount: action.payload,
  }),
  setReceive: (state: DrawerRedeemState, action: { payload: string }) => ({
    ...state,
    receive: action.payload,
  }),
  setErrorMsg: (state: DrawerRedeemState, action: { payload: string }) => ({
    ...state,
    errorMsg: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'redeemDrawer',
  initialState,
  reducers,
});
