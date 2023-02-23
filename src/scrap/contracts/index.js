import { ethers } from 'ethers';
import { BigNumber } from 'bignumber.js';
import VAULT_ABI from './abi/vault.json';
import ERC20_ABI from './abi/erc20.json';
import CRYPTO_POOL_ABI from './abi/crypto-pool.json';

const BASE = {
  INITIALIZED: false,
  DEFAULT_PROVIDER: null,
};

const LYRA_FINANCE = {
  INITIALIZED: false,
  LYRA_TOKEN: {
    ABI: ERC20_ABI,
    ADDRESS: '0x01BA67AAC7f75f647D94220Cc98FB30FCc5105Bf',
    CONTRACT: null,
    METHODS: null,
  },
  STK_LYRA_TOKEN: {
    ABI: ERC20_ABI,
    ADDRESS: '0xCb9f85730f57732fc899fb158164b9Ed60c77D49',
    CONTRACT: null,
    METHODS: null,
  },
  VAULT: {
    ABI: VAULT_ABI,
    ADDRESS: '0x8D8802c567e70ccADAF730263aecc60A91AC163D',
    CONTRACT: null,
    METHODS: null,
  },
  WS_LYRA_POOL: {
    ABI: CRYPTO_POOL_ABI,
    ADDRESS: '0xCa6cF273AB17073248654363Aa00b102540aa5Ea',
    CONTRACT: null,
    METHODS: null,
  },
};

const INIT_BASE = () => {
  if (!BASE.INITIALIZED) {
    BASE.INITIALIZED = true;
    BASE.DEFAULT_PROVIDER = ethers.getDefaultProvider(null, {
      alchemy: 'XnkzWqO3JbuJmw5n0rvsc0dftWOerxOk',
      infura: 'b3c6bd7130034bb1ac6b0606ab2beec6',
    });
  }

  return BASE;
};

const NEW_CONTRACT = ({ ADDRESS, ABI }) => {
  return new ethers.Contract(ADDRESS, ABI, BASE.DEFAULT_PROVIDER);
};

const INIT_LYRA_FINANCE = () => {
  if (!BASE.INITIALIZED) {
    console.log('NOT INITIALIZED');
    INIT_BASE();
  }

  if (!LYRA_FINANCE.INITIALIZED) {
    LYRA_FINANCE.INITIALIZED = true;

    const LYRA_TOKEN = NEW_CONTRACT(LYRA_FINANCE.LYRA_TOKEN);
    const STK_LYRA_TOKEN = NEW_CONTRACT(LYRA_FINANCE.STK_LYRA_TOKEN);
    const VAULT = NEW_CONTRACT(LYRA_FINANCE.VAULT);

    LYRA_FINANCE.LYRA_TOKEN.CONTRACT = LYRA_TOKEN;
    LYRA_FINANCE.STK_LYRA_TOKEN.CONTRACT = STK_LYRA_TOKEN;
    LYRA_FINANCE.VAULT.CONTRACT = VAULT;
    LYRA_FINANCE.WS_LYRA_POOL.CONTRACT = NEW_CONTRACT(
      LYRA_FINANCE.WS_LYRA_POOL
    );
    LYRA_FINANCE.LYRA_TOKEN.METHODS = {
      ALLOWANCE: ALLOWANCE(LYRA_TOKEN, LYRA_FINANCE.VAULT.ADDRESS),
      BALANCE_OF: BALANCE_OF(LYRA_TOKEN),
    };
    LYRA_FINANCE.STK_LYRA_TOKEN.METHODS = {
      ALLOWANCE: ALLOWANCE(STK_LYRA_TOKEN, LYRA_FINANCE.VAULT.ADDRESS),
      BALANCE_OF: BALANCE_OF(STK_LYRA_TOKEN),
    };
  }

  return LYRA_FINANCE;
};

const ALLOWANCE = (contract, spender) => async (user) => {
  if (!BASE.INITIALIZED) {
    throw new Error('Contracts not initialized');
  }

  const allowance = await contract.allowance(user, spender);

  return new BigNumber(allowance.toString());
};

const BALANCE_OF = (contract) => async (user) => {
  if (!BASE.INITIALIZED) {
    throw new Error('Contracts not initialized');
  }

  const balance = await contract.balanceOf(user);

  return new BigNumber(balance.toString());
};

export default {
  INIT_BASE,
  INIT_LYRA_FINANCE,
  LYRA_FINANCE,
};
