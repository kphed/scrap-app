import { combineReducers } from '@reduxjs/toolkit';
import drawer from './reducers/drawer';
import depositDrawer from './reducers/drawer/deposit';
import redeemDrawer from './reducers/drawer/redeem';

export const rootReducer = combineReducers({
  drawer: drawer.reducer,
  depositDrawer: depositDrawer.reducer,
  redeemDrawer: redeemDrawer.reducer,
});
