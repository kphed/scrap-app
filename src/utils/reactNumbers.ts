import { BigNumber } from 'bignumber.js';

interface Balance {
  full: string;
  truncated: string;
}

export const formatBalance: (n: BigNumber) => Balance = (n: BigNumber) => {
  return {
    full: n.toFormat(18),
    truncated: n.toFormat(6),
  };
};
