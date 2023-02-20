import { combineReducers } from '@reduxjs/toolkit';
import user from './reducers/user';

export const rootReducer = combineReducers({
  user: user.reducer,
});
