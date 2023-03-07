import { BigNumber } from 'bignumber.js';

export const formatBalance: (n: BigNumber) => string = (n: BigNumber) => {
  const balance = new BigNumber(n.toString());

  return balance.dividedBy(1e18).toFormat(6);
};
