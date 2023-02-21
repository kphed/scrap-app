import { combineReducers } from '@reduxjs/toolkit';
import user from './reducers/user';
import drawer from './reducers/drawer';
import drawerDeposit from './reducers/drawer/deposit';
import deposit from './reducers/deposit';

export const rootReducer = combineReducers({
  user: user.reducer,
  drawer: drawer.reducer,
  drawerDeposit: drawerDeposit.reducer,
  deposit: deposit.reducer,
});
