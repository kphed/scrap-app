import { ethers } from 'ethers';

export const defaultProvider = ethers.getDefaultProvider(undefined, {
  alchemy: 'XnkzWqO3JbuJmw5n0rvsc0dftWOerxOk',
  infura: 'b3c6bd7130034bb1ac6b0606ab2beec6',
});

export const jsonRpcProvider = new ethers.providers.JsonRpcProvider(
  'https://eth-mainnet.g.alchemy.com/v2/hVpwavOXLN3dxNI--2iMNKGIsFmUXEUv',
  1
);

export const optimisticJsonRpcProvider = new ethers.providers.JsonRpcProvider(
  'https://opt-mainnet.g.alchemy.com/v2/9AHP5NcgEOc1hMkT9sERVbsgVjgjo-d3',
  10
);
