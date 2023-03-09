import { useState, useEffect } from 'react';
import { useContractRead } from 'wagmi';
import { BigNumber } from 'bignumber.js';
import erc20Abi from '../../../../contracts/abi/erc20.json';

const useAllowance = (
  address: `0x${string}`,
  owner: `0x${string}`,
  spender: `0x${string}`
) => {
  const [allowance, setAllowance] = useState(new BigNumber(0));
  const { data } = useContractRead({
    address,
    abi: erc20Abi,
    functionName: 'allowance',
    args: [owner, spender],
  });

  useEffect(() => {
    const dataBN = new BigNumber(data ? data.toString() : 0);

    if (!dataBN.isEqualTo(allowance)) setAllowance(dataBN);
  }, [allowance, setAllowance, data]);

  return allowance;
};

export default useAllowance;
