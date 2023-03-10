import { BigNumber } from 'bignumber.js';
import { ethers } from 'ethers';

export const DEPOSIT_INPUT_ERRORS = {
  INVALID_AMOUNT: 'Amount is invalid',
  ZERO_AMOUNT: 'Amount cannot be zero',
  INSUFFICIENT_BALANCE: 'Amount exceeds balance',
};

export const toWei: (n: string) => string = (n: string) =>
  new BigNumber(n).multipliedBy(1e18).toFixed(0);

export const toDecimal = (n: string) => new BigNumber(n).toFormat(18);

export const requireApproval = (value: string, allowance: string) => {
  const valueBN = new BigNumber(value).multipliedBy(1e18);
  const allowanceBN = new BigNumber(allowance);

  if (allowanceBN.isZero()) return true;
  if (allowanceBN.isLessThan(valueBN)) return true;

  return false;
};

export const validateInputAmount = (amount: string, balance: string) => {
  const amountBN = new BigNumber(amount).multipliedBy(1e18);
  const balanceBN = new BigNumber(balance);

  let amountError = '';

  if (amountBN.isZero()) {
    amountError = DEPOSIT_INPUT_ERRORS.ZERO_AMOUNT;
  } else if (balanceBN.isLessThan(amountBN)) {
    amountError = DEPOSIT_INPUT_ERRORS.INSUFFICIENT_BALANCE;
  }

  return amountError;
};

export const needsApproval = (amount: string, allowance: string) => {
  const amountBN = new BigNumber(amount).multipliedBy('1e18');
  const allowanceBN = new BigNumber(allowance.toString());

  return amountBN.isGreaterThan(allowanceBN);
};
