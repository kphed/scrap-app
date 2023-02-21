import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeStep: 0,
  tokenIndex: 0,
  amount: '0',
  balance: '0',
  allowance: '0',
};

const reducers = {
  setActiveStep: (state, action) => ({
    ...state,
    activeStep: action.payload,
  }),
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
  incrementActiveStep: (state) => ({
    ...state,
    activeStep: state.activeStep + 1,
  }),
  decrementActiveStep: (state) => ({
    ...state,
    activeStep: state.activeStep && state.activeStep - 1,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawerDeposit',
  initialState,
  reducers,
});
