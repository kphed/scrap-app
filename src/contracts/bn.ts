import { BigNumber } from 'bignumber.js';

export const toWei = (value) => {
  return new BigNumber(value).multipliedBy('1e18').toFixed(0);
};
