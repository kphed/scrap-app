import { useState, useEffect } from 'react';
import { useAccount, useBalance as useBalanceWagmi } from 'wagmi';
import { BigNumber } from 'bignumber.js';

const useBalance = (token: `0x${string}`) => {
  const [balance, setBalance] = useState({
    value: '0',
    formatted: '0',
  });
  const { address } = useAccount();
  const { data } = useBalanceWagmi({ address, token });

  useEffect(() => {
    if (address && data && balance.formatted === '0') {
      const dataBN = new BigNumber(data.value.toString());

      setBalance({
        value: dataBN.toFixed(0),
        formatted: dataBN.dividedBy(1e18).toFixed(18),
      });
    }
  }, [address, data, balance]);

  return balance;
};

export default useBalance;
