import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  address: '',
  balances: {},
};

const reducers = {
  setIsLoading: (state, action) => ({
    ...state,
    isLoading: action.payload,
  }),
  setAddress: (state, action) => ({
    ...state,
    address: action.payload,
  }),
  setBalance: (state, action) => {
    const { symbol, balance } = action.payload;

    return {
      ...state,
      balances: {
        ...state.balances,
        [symbol]: balance,
      },
    };
  },
};

export default createSlice({
  name: 'user',
  initialState,
  reducers,
});
