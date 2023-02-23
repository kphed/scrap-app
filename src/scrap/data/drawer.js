import { BigNumber } from 'bignumber.js';
import ERC20_ABI from 'src/scrap/contracts/abi/erc20.json';
import VAULT_ABI from 'src/scrap/contracts/abi/vault.json';
import contracts from 'src/scrap/contracts';

const { LYRA_FINANCE, INIT_LYRA_FINANCE } = contracts;

export const DEPOSIT_INPUT_ERRORS = {
  INVALID_AMOUNT: 'Amount is invalid',
  ZERO_AMOUNT: 'Amount cannot be zero',
  INSUFFICIENT_BALANCE: 'Amount exceeds balance',
};

export const ALLOWANCE_PARAMS = {
  ERC20_ABI,
  VAULT_ADDRESS: LYRA_FINANCE.VAULT.ADDRESS,
};

export const VAULT_PARAMS = {
  VAULT_ABI,
  VAULT_ADDRESS: LYRA_FINANCE.VAULT.ADDRESS,
};

export const contents = {
  lyraFinance: {
    apps: {
      roboVault: {
        actions: {
          deposit: {
            title: 'Deposit',
            description:
              'Deposit LYRA or stkLYRA into the Robo Vault and receive wsLYRA (wrapped-staked stkLYRA).',
          },
          redeem: {
            title: 'Redeem',
            description:
              'Redeem wsLYRA and receive stkLYRA from the Robo Vault.',
          },
        },
      },
    },
  },
};

export const depositContents = {
  lyraFinance: {
    apps: {
      roboVault: {
        actions: {
          deposit: {
            tokens: [
              {
                symbol: 'stkLYRA',
                address: LYRA_FINANCE.STK_LYRA_TOKEN.ADDRESS,
                depositFunctionName: 'deposit',
              },
              {
                symbol: 'LYRA',
                address: LYRA_FINANCE.LYRA_TOKEN.ADDRESS,
                depositFunctionName: 'depositLYRA',
              },
            ],
          },
          redeem: {
            tokens: [
              {
                symbol: 'wsLYRA',
                address: LYRA_FINANCE.VAULT.ADDRESS,
                redeemFunctionName: 'redeem',
              },
            ],
          },
        },
      },
    },
  },
};

export const getDepositTokens = (project, app) =>
  depositContents[project].apps[app].actions.deposit.tokens;

export const getRedeemTokens = (project, app) =>
  depositContents[project].apps[app].actions.redeem.tokens;

export const validateAmount = (amount, balance) => {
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

export const needsApproval = (amount, allowance) => {
  const amountBN = new BigNumber(amount).multipliedBy('1e18');
  const allowanceBN = new BigNumber(allowance.toString());

  return amountBN.isGreaterThan(allowanceBN);
};

export const formatAmount = (amount) => {
  return new BigNumber(amount).multipliedBy('1e18').toFixed(0);
};

export const formatReceive = (receive) => {
  return new BigNumber(receive).dividedBy('1e18').toFixed(4);
};

export const callStaticDepositLYRA = (amount, user) => {
  if (!LYRA_FINANCE.VAULT.CONTRACT) {
    INIT_LYRA_FINANCE();
  }

  return LYRA_FINANCE.VAULT.CONTRACT.callStatic.depositLYRA(amount, user, {
    from: user,
  });
};

export const callStaticDepositStkLYRA = (amount, user) => {
  if (!LYRA_FINANCE.VAULT.CONTRACT) {
    INIT_LYRA_FINANCE();
  }

  return LYRA_FINANCE.VAULT.CONTRACT.callStatic.deposit(amount, user, {
    from: user,
  });
};

export const callStaticRedeemWsLYRA = (amount, user) => {
  if (!LYRA_FINANCE.VAULT.CONTRACT) {
    INIT_LYRA_FINANCE();
  }

  return LYRA_FINANCE.VAULT.CONTRACT.callStatic.redeem(amount, user, user, {
    from: user,
  });
};

export const callStaticExchangeLyraForWsLyra = (amount, user) => {
  if (!LYRA_FINANCE.WS_LYRA_POOL.CONTRACT) {
    INIT_LYRA_FINANCE();
  }

  return LYRA_FINANCE.WS_LYRA_POOL.CONTRACT.callStatic[
    'exchange_underlying(uint256,uint256,uint256,uint256)'
  ](0, 1, new BigNumber(amount).toFixed(0), 0, {
    from: user,
  });
};
