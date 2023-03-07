import { BigNumber } from 'bignumber.js';

export const toWei: (n: string) => string = (n: string) =>
  new BigNumber(n).multipliedBy(1e18).toFixed(0);
