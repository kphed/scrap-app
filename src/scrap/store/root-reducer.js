import { combineReducers } from '@reduxjs/toolkit';
import user from './reducers/user';
import drawer from './reducers/drawer';
import drawerDeposit from './reducers/drawer/deposit';
import drawerRedeem from './reducers/drawer/redeem';

export const rootReducer = combineReducers({
  user: user.reducer,
  drawer: drawer.reducer,
  drawerDeposit: drawerDeposit.reducer,
  drawerRedeem: drawerRedeem.reducer,
});
