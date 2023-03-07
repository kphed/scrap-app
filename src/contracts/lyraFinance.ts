import { ethers } from 'ethers';
import Lyra from '@lyrafinance/lyra-js';
import { BigNumber } from 'bignumber.js';
import {
  defaultProvider,
  jsonRpcProvider,
  optimisticJsonRpcProvider,
} from './provider';
import erc20Abi from './abi/erc20.json';
import vaultAbi from './abi/vault.json';
import cryptoPoolAbi from './abi/crypto-pool.json';

export const lyra = new ethers.Contract(
  '0x01BA67AAC7f75f647D94220Cc98FB30FCc5105Bf',
  erc20Abi,
  defaultProvider
);

export const stkLyra = new ethers.Contract(
  '0xCb9f85730f57732fc899fb158164b9Ed60c77D49',
  erc20Abi,
  defaultProvider
);

export const wsLyra = new ethers.Contract(
  '0x8D8802c567e70ccADAF730263aecc60A91AC163D',
  erc20Abi,
  defaultProvider
);

export const wsLyraVault = new ethers.Contract(
  '0x8D8802c567e70ccADAF730263aecc60A91AC163D',
  vaultAbi,
  defaultProvider
);

export const wsLyraPool = new ethers.Contract(
  '0xCa6cF273AB17073248654363Aa00b102540aa5Ea',
  cryptoPoolAbi,
  defaultProvider
);

export const getBoostedRewardRate = async () => {
  const lyra = new Lyra({
    provider: optimisticJsonRpcProvider,
    ethereumProvider: jsonRpcProvider,
    optimismProvider: optimisticJsonRpcProvider,
  });
  const globalRewardEpochs = await lyra.globalRewardEpochs();
  const [stakingApy] =
    globalRewardEpochs[globalRewardEpochs.length - 1].stakingApy;
  const principal = 100;
  const n = 365;

  return new BigNumber(
    principal * Math.pow(1 + stakingApy.amount / n, n * 1) - principal
  ).toFixed(2);
};

export const tokenExchangeRateParams = async () => {};
