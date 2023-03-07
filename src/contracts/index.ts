import { ethers } from 'ethers';
import VAULT_ABI from './abi/vault.json';
import ERC20_ABI from './abi/erc20.json';
import CRYPTO_POOL_ABI from './abi/crypto-pool.json';

interface Base {
  INITIALIZED: boolean;
  DEFAULT_PROVIDER: ethers.providers.Provider | ethers.Signer | undefined;
}

interface Contract {
  ABI: { [key: string]: any }[];
  ADDRESS: `0x${string}`;
  CONTRACT: ethers.Contract | null;
  METHODS: { [key: string]: any } | null;
}

interface Protocol {
  INITIALIZED: boolean;
  CONTRACTS: { [key: string]: Contract };
}

const BASE: Base = {
  INITIALIZED: false,
  DEFAULT_PROVIDER: undefined,
};

const LYRA_FINANCE: Protocol = {
  INITIALIZED: false,
  CONTRACTS: {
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

const NEW_CONTRACT = ({
  ADDRESS,
  ABI,
}: {
  ADDRESS: `0x${string}`;
  ABI: { [key: string]: any }[];
}) => {
  return new ethers.Contract(ADDRESS, ABI, BASE.DEFAULT_PROVIDER);
};

const INIT_LYRA_FINANCE = () => {
  if (!BASE.INITIALIZED) {
    INIT_BASE();
  }

  if (!LYRA_FINANCE.INITIALIZED) {
    LYRA_FINANCE.INITIALIZED = true;
    LYRA_FINANCE.CONTRACTS.LYRA_TOKEN.CONTRACT = NEW_CONTRACT(
      LYRA_FINANCE.CONTRACTS.LYRA_TOKEN
    );
    LYRA_FINANCE.CONTRACTS.STK_LYRA_TOKEN.CONTRACT = NEW_CONTRACT(
      LYRA_FINANCE.CONTRACTS.STK_LYRA_TOKEN
    );
    LYRA_FINANCE.CONTRACTS.VAULT.CONTRACT = NEW_CONTRACT(
      LYRA_FINANCE.CONTRACTS.VAULT
    );
    LYRA_FINANCE.CONTRACTS.WS_LYRA_POOL.CONTRACT = NEW_CONTRACT(
      LYRA_FINANCE.CONTRACTS.WS_LYRA_POOL
    );
  }

  return LYRA_FINANCE;
};

export default {
  INIT_BASE,
  INIT_LYRA_FINANCE,
  LYRA_FINANCE,
};
