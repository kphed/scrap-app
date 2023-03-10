import { createSlice } from '@reduxjs/toolkit';

interface InputAmount {
  value: string;
}

interface SetValue {
  payload: string;
}

const initialState: InputAmount = {
  value: '0',
};

const reducers = {
  setValue: (state: InputAmount, action: SetValue) => {
    return {
      ...state,
      value: action.payload,
    };
  },
};

export default createSlice({
  name: 'deposit/inputAmount',
  initialState,
  reducers,
});
