import { ethers } from 'ethers';
import Lyra, { Chain } from '@lyrafinance/lyra-js';
import { BigNumber } from 'bignumber.js';
import contracts from '../';
import erc20Abi from '../abi/erc20.json';
import vaultAbi from '../abi/vault.json';
import { toWei } from '../bn.js';

contracts.INIT_LYRA_FINANCE();

let LYRA;

const { LYRA_TOKEN, STK_LYRA_TOKEN, VAULT } = contracts.LYRA_FINANCE;

export const depositTokens = ['stkLYRA', 'LYRA'];

export const useDepositBalanceParams = (tokenIndex, address) => ({
  address,
  token: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  watch: true,
});

export const useRedeemBalanceParams = (address) => ({
  address,
  token: VAULT.ADDRESS,
  watch: true,
});

export const useContractReadAllowanceParams = (tokenIndex, owner) => ({
  address: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  abi: erc20Abi,
  functionName: 'allowance',
  args: [owner, VAULT.ADDRESS],
});

export const usePrepareContractWriteApproveParams = (tokenIndex) => ({
  address: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  abi: erc20Abi,
  functionName: 'approve',
  args: [VAULT.ADDRESS, ethers.constants.MaxUint256],
});

export const usePrepareContractWriteDepositParams = (
  tokenIndex,
  assets,
  user
) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: tokenIndex === 0 ? 'deposit' : 'depositLYRA',
  args: [toWei(assets), user],
});

export const usePrepareContractWriteRedeemParams = (shares, user) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: 'redeem',
  args: [toWei(shares), user, user],
});

export const callStaticDeposit = async (tokenIndex, assets, user) => {
  const callStatic =
    tokenIndex === 0
      ? VAULT.CONTRACT.callStatic.deposit
      : VAULT.CONTRACT.callStatic.depositLYRA;
  const shares = await callStatic(toWei(assets), user, {
    from: user,
  });

  return shares.toString();
};

export const callStaticRedeem = async (shares, user) => {
  const assets = await VAULT.CONTRACT.callStatic.redeem(
    toWei(shares),
    user,
    user,
    {
      from: user,
    }
  );

  return assets.toString();
};

export const validateCallStaticDeposit = (
  address,
  activeStep,
  amount,
  balance
) => {
  const amountBN = new BigNumber(toWei(amount));
  const balanceBN =
    typeof balance === 'string' || typeof balance === 'number'
      ? new BigNumber(balance)
      : new BigNumber(balance.toString());

  if (!address) return false;
  if (activeStep < 1) return false;
  if (amountBN.isZero() || amountBN.isNaN()) return false;
  if (balanceBN.isZero() || balanceBN.isNaN()) return false;
  if (amountBN.isGreaterThan(balanceBN)) return false;

  return true;
};

export const validateCallStaticRedeem = (
  address,
  activeStep,
  amount,
  balance
) => {
  const amountBN = new BigNumber(toWei(amount));
  const balanceBN =
    typeof balance === 'string' || typeof balance === 'number'
      ? new BigNumber(balance)
      : new BigNumber(balance.toString());

  if (!address) return false;
  if (activeStep !== 0) return false;
  if (amountBN.isZero() || amountBN.isNaN()) return false;
  if (balanceBN.isZero() || balanceBN.isNaN()) return false;
  if (amountBN.isGreaterThan(balanceBN)) return false;

  return true;
};

export const formatInputValue = (value) => {
  const valueBN =
    typeof value === 'string' || typeof value === 'number'
      ? new BigNumber(value)
      : new BigNumber(value.toString());

  return valueBN.isNaN() ? '0' : valueBN.toFixed(18);
};

export const formatDisplayValue = (value) => {
  const valueBN =
    typeof value === 'string' || typeof value === 'number'
      ? new BigNumber(value)
      : new BigNumber(value.toString());

  return valueBN.isNaN() ? '0' : valueBN.dividedBy('1e18').toFixed(18);
};

export const getLyraStakingApy = async () => {
  const config = {
    provider: new ethers.providers.JsonRpcProvider(
      'https://opt-mainnet.g.alchemy.com/v2/9AHP5NcgEOc1hMkT9sERVbsgVjgjo-d3',
      10
    ),
    optimismProvider: new ethers.providers.JsonRpcProvider(
      'https://opt-mainnet.g.alchemy.com/v2/9AHP5NcgEOc1hMkT9sERVbsgVjgjo-d3',
      10
    ),
    ethereumProvider: new ethers.providers.JsonRpcProvider(
      'https://eth-mainnet.g.alchemy.com/v2/hVpwavOXLN3dxNI--2iMNKGIsFmUXEUv',
      1
    ),
  };
  const lyra = new Lyra(config);
  const globalRewardEpochs = await lyra.globalRewardEpochs();
  const stakingApy =
    globalRewardEpochs[globalRewardEpochs.length - 1].stakingApy[0].amount;
  const principal = 100;
  const n = 365;

  return new BigNumber(
    principal * Math.pow(1 + stakingApy / n, n * 1) - principal
  ).toFixed(2);
};
