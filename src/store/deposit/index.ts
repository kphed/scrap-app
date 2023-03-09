import { createSlice } from '@reduxjs/toolkit';

interface Deposit {
  isOpen: boolean;
  activeStep: number;
}

const initialState: Deposit = {
  isOpen: false,
  activeStep: 0,
};

const reducers = {
  open: (state: Deposit) => ({
    ...state,
    isOpen: true,
  }),
  close: () => ({
    ...initialState,
  }),
  selectTokenNext: (state: Deposit) => ({
    ...state,
    activeStep: 1,
  }),
  inputAmountNext: (state: Deposit) => ({
    ...state,
    activeStep: 2,
  }),
  inputAmountBack: (state: Deposit) => ({
    ...state,
    activeStep: 0,
  }),
};

export default createSlice({
  name: 'deposit',
  initialState,
  reducers,
});
