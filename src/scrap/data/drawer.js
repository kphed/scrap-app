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
            tokens: ['stkLYRA', 'LYRA'],
          },
        },
      },
    },
  },
};

export const getDepositTokens = (project, app) =>
  depositContents[project].apps[app].actions.deposit.tokens;
