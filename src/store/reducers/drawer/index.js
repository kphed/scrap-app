import { createSlice } from '@reduxjs/toolkit';
import { contents } from 'src/scrap/data/drawer';

const initialState = {
  activeStep: 0,
  title: '',
  description: '',
  action: '',
};

const reducers = {
  setDrawer: (state, { payload: { project, app, action } }) => {
    return {
      ...state,
      ...contents[project].apps[app].actions[action],
      action,
    };
  },
  setActiveStep: (state, action) => ({
    ...state,
    activeStep: action.payload,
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
  name: 'drawer',
  initialState,
  reducers,
});
