import { BigNumber } from 'bignumber.js';

export const DEPOSIT_INPUT_ERRORS = {
  INVALID_AMOUNT: 'Amount is invalid',
  ZERO_AMOUNT: 'Amount cannot be zero',
  INSUFFICIENT_BALANCE: 'Amount exceeds balance',
};

export const contents = {
  lyraFinance: {
    apps: {
      roboVault: {
        actions: {
          deposit: {
            title: 'Deposit',
            description:
              'Deposit stkLYRA or LYRA and receive wsLYRA, which boosts your APR and is instantly exchangeable for LYRA (no 14-day delay).',
          },
          redeem: {
            title: 'Redeem',
            description: 'Redeem wsLYRA for stkLYRA.',
          },
        },
      },
    },
  },
};

export const validateAmount = (amount: string, balance: string) => {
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
