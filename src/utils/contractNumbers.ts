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

export const requireApproval = (
  amount: string,
  allowance: ethers.BigNumber | undefined
) => {
  const amountBN = new BigNumber(amount).multipliedBy(1e18);

  if (amountBN.isZero()) return true;
  if (!allowance) return true;

  const allowanceBN = new BigNumber(allowance.toString());

  if (allowanceBN.isZero()) return true;
  if (allowanceBN.isLessThan(amountBN)) return true;

  return false;
};

export const validateInputAmount = (amount: string, balance: string) => {
  const amountBN = new BigNumber(amount).multipliedBy('1e18');
  const balanceBN = new BigNumber(balance.toString());

  let amountError = '';

  if (amount === '') {
    amountError = DEPOSIT_INPUT_ERRORS.INVALID_AMOUNT;
  } else if (amountBN.isZero()) {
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
