import { combineReducers } from '@reduxjs/toolkit';
import drawer from './reducers/drawer';
import depositDrawer from './reducers/drawer/deposit';
import redeemDrawer from './reducers/drawer/redeem';
import deposit from './deposit';
import depositSelectToken from './deposit/selectToken';
import depositInputAmount from './deposit/inputAmount';

export const rootReducer = combineReducers({
  drawer: drawer.reducer,
  depositDrawer: depositDrawer.reducer,
  redeemDrawer: redeemDrawer.reducer,
  deposit: deposit.reducer,
  depositSelectToken: depositSelectToken.reducer,
  depositInputAmount: depositInputAmount.reducer,
});
