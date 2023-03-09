import { useState, useEffect } from 'react';
import { useAccount, useContractRead } from 'wagmi';
import { BigNumber } from 'bignumber.js';
import erc20Abi from '../../../../contracts/abi/erc20.json';

const useAllowance = (token: `0x${string}`, spender: `0x${string}`) => {
  const [allowance, setAllowance] = useState(new BigNumber(0));
  const { address } = useAccount();
  const { data } = useContractRead({
    address: token,
    abi: erc20Abi,
    functionName: 'allowance',
    args: [address, spender],
  });

  useEffect(() => {
    if (address && data) {
      const dataBN = new BigNumber(data.toString());

      if (!dataBN.isEqualTo(allowance)) setAllowance(dataBN);
    }
  }, [address, data, allowance]);

  return allowance;
};

export default useAllowance;
