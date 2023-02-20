import { combineReducers } from '@reduxjs/toolkit';
import user from './reducers/user';
import deposit from './reducers/deposit';

export const rootReducer = combineReducers({
  user: user.reducer,
  deposit: deposit.reducer,
});
