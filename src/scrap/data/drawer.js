import { BigNumber } from 'bignumber.js';
import ERC20_ABI from 'src/scrap/contracts/abi/erc20.json';
import VAULT_ABI from 'src/scrap/contracts/abi/vault.json';
import { LYRA_FINANCE } from 'src/scrap/contracts';

export const DEPOSIT_INPUT_ERRORS = {
  INVALID_AMOUNT: 'Amount is invalid',
  ZERO_AMOUNT: 'Amount cannot be zero',
  INSUFFICIENT_BALANCE: 'Amount exceeds balance',
};

export const ALLOWANCE_PARAMS = {
  ERC20_ABI,
  VAULT_ADDRESS: LYRA_FINANCE.VAULT.ADDRESS,
};

export const DEPOSIT_PARAMS = {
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
          withdraw: {
            title: 'Withdraw',
            description:
              'Withdraw stkLYRA from the Robo Vault by redeeming wsLYRA.',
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
        },
      },
    },
  },
};

export const getDepositTokens = (project, app) =>
  depositContents[project].apps[app].actions.deposit.tokens;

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

export const contractCallStatic = async (
  contract,
  functionName,
  args,
  userAddress
) => {
  const result = await contract.callStatic[functionName](...args, {
    from: userAddress,
  });

  console.log('\n');
  console.log('RESULT', result);
  console.log('\n');

  return result;
};

export const callStaticDepositLYRA = (amount, user) => {
  if (!LYRA_FINANCE.VAULT.CONTRACT) {
    console.log('NOT INITIALIZED');

    return;
  }

  return LYRA_FINANCE.VAULT.CONTRACT.callStatic.depositLYRA(amount, user, {
    from: user,
  });
};

export const callStaticDepositStkLYRA = (amount, user) => {
  if (!LYRA_FINANCE.VAULT.CONTRACT) {
    console.log('NOT INITIALIZED');

    return;
  }

  return LYRA_FINANCE.VAULT.CONTRACT.callStatic.deposit(amount, user, {
    from: user,
  });
};
