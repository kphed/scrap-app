import { createSlice } from '@reduxjs/toolkit';

interface SelectToken {
  tokenIndex: number;
  tokens: string[];
}

interface SetTokenIndex {
  payload: number;
}

const tokens = ['stkLYRA', 'LYRA'];

const initialState: SelectToken = {
  tokenIndex: 0,
  tokens,
};

const reducers = {
  setTokenIndex: (state: SelectToken, action: SetTokenIndex) => {
    if (action.payload >= tokens.length) return { ...state };

    return {
      ...state,
      tokenIndex: action.payload,
    };
  },
};

export default createSlice({
  name: 'deposit/selectToken',
  initialState,
  reducers,
});
