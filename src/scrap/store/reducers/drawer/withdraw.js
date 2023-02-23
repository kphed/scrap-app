import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeStep: 0,
  amount: '0',
  receive: '0',
  errorMsg: '',
};

const reducers = {
  setActiveStep: (state, action) => ({
    ...state,
    activeStep: action.payload,
  }),
  setAmount: (state, action) => ({
    ...state,
    amount: action.payload,
  }),
  setReceive: (state, action) => ({
    ...state,
    receive: action.payload,
  }),
  incrementActiveStep: (state) => ({
    ...state,
    activeStep: state.activeStep + 1,
  }),
  decrementActiveStep: (state) => ({
    ...state,
    activeStep: state.activeStep && state.activeStep - 1,
  }),
  setErrorMsg: (state, action) => ({
    ...state,
    errorMsg: action.payload,
  }),
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawerWithdraw',
  initialState,
  reducers,
});
