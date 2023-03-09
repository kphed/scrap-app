import { useState, useEffect } from 'react';
import { useAccount, useBalance } from 'wagmi';
import { BigNumber } from 'bignumber.js';

const useFormattedBalance = (token: `0x${string}`) => {
  const [formattedBalance, setFormattedBalance] = useState('');
  const { address } = useAccount();
  const { data } = useBalance({ address, token });

  useEffect(() => {
    if (address && data && !formattedBalance)
      setFormattedBalance(
        new BigNumber(data.value.toString()).dividedBy(1e18).toFixed(18)
      );
  }, [address, data, formattedBalance]);

  return formattedBalance;
};

export default useFormattedBalance;
