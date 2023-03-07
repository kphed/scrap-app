import { ethers } from 'ethers';
import Lyra from '@lyrafinance/lyra-js';
import { BigNumber } from 'bignumber.js';
import contracts from '..';
import erc20Abi from '../abi/erc20.json';
import vaultAbi from '../abi/vault.json';
import { toWei } from '../../utils/contractNumbers';

contracts.INIT_LYRA_FINANCE();

const { LYRA_TOKEN, STK_LYRA_TOKEN, VAULT } = contracts.LYRA_FINANCE.CONTRACTS;

export const depositTokenSymbols = ['stkLYRA', 'LYRA'];

export const depositTokenAddresses: `0x${string}`[] = [
  STK_LYRA_TOKEN.ADDRESS,
  LYRA_TOKEN.ADDRESS,
];

export const useBalanceParams = (
  address: `0x${string}` | undefined,
  token: `0x${string}` | undefined
) => ({
  address,
  token: token,
  watch: true,
});

export const useRedeemBalanceParams = (address: `0x${string}` | undefined) => ({
  address,
  token: VAULT.ADDRESS,
  watch: true,
});

export const useContractReadAllowanceParams = (
  tokenIndex: number,
  address: `0x${string}` | undefined
) => ({
  address: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  abi: erc20Abi,
  functionName: 'allowance',
  args: [address, VAULT.ADDRESS],
});

export const usePrepareContractWriteApproveParams = (tokenIndex: number) => ({
  address: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  abi: erc20Abi,
  functionName: 'approve',
  args: [VAULT.ADDRESS, ethers.constants.MaxUint256],
});

export const usePrepareContractWriteDepositParams = (
  tokenIndex: number,
  assets: string,
  address: `0x${string}` | undefined
) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: tokenIndex === 0 ? 'deposit' : 'depositLYRA',
  args: [toWei(assets), address],
});

export const usePrepareContractWriteRedeemParams = (
  shares: string,
  address: `0x${string}` | undefined
) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: 'redeem',
  args: [toWei(shares), address, address],
});

export const callStaticDeposit = async (
  tokenIndex: number,
  assets: string,
  address: `0x$string` | undefined
) => {
  const callStatic =
    tokenIndex === 0
      ? VAULT.CONTRACT.callStatic.deposit
      : VAULT.CONTRACT.callStatic.depositLYRA;
  const shares = await callStatic(toWei(assets), address, {
    from: address,
  });

  return shares.toString();
};

export const callStaticRedeem = async (
  shares: string,
  address: `0x${string}` | undefined
) => {
  const assets = await VAULT.CONTRACT.callStatic.redeem(
    toWei(shares),
    address,
    address,
    {
      from: address,
    }
  );

  return assets.toString();
};

export const validateCallStaticDeposit = (
  address: `0x${string}` | undefined,
  activeStep: number,
  amount: string,
  balance: string
) => {
  const amountBN = new BigNumber(toWei(amount));
  const balanceBN = new BigNumber(balance);

  if (!address) return false;
  if (activeStep < 1) return false;
  if (amountBN.isZero() || amountBN.isNaN()) return false;
  if (balanceBN.isZero() || balanceBN.isNaN()) return false;
  if (amountBN.isGreaterThan(balanceBN)) return false;

  return true;
};

export const validateCallStaticRedeem = (
  address: `0x${string}` | undefined,
  activeStep: number,
  amount: string,
  balance: string
) => {
  const amountBN = new BigNumber(toWei(amount));
  const balanceBN = new BigNumber(balance);

  if (!address) return false;
  if (activeStep !== 0) return false;
  if (amountBN.isZero() || amountBN.isNaN()) return false;
  if (balanceBN.isZero() || balanceBN.isNaN()) return false;
  if (amountBN.isGreaterThan(balanceBN)) return false;

  return true;
};

export const formatInputValue = (value: string) => {
  const valueBN = new BigNumber(value);

  return valueBN.isNaN() ? '0' : valueBN.toFixed(18);
};

export const formatDisplayValue = (value: string) => {
  const valueBN = new BigNumber(value);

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
