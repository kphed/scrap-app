import { createSlice } from '@reduxjs/toolkit';
import { contents } from 'src/scrap/data/drawer';

const initialState = {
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
  clearState: () => ({ ...initialState }),
};

export default createSlice({
  name: 'drawer',
  initialState,
  reducers,
});
