import { combineReducers } from '@reduxjs/toolkit';
import user from './reducers/user';
import drawer from './reducers/drawer';
import deposit from './reducers/deposit';

export const rootReducer = combineReducers({
  user: user.reducer,
  drawer: drawer.reducer,
  deposit: deposit.reducer,
});
