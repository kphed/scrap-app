import { useState, useEffect } from 'react';
import { useBalance } from 'wagmi';
import { BigNumber } from 'bignumber.js';

const useFormattedBalance = (address: `0x${string}`, token: `0x${string}`) => {
  const [formattedBalance, setFormattedBalance] = useState('');
  const { data } = useBalance({ address, token });

  useEffect(() => {
    if (!formattedBalance && data)
      setFormattedBalance(
        new BigNumber(data.value.toString()).dividedBy(1e18).toFixed(18)
      );
  }, [formattedBalance, setFormattedBalance, data]);

  return formattedBalance;
};

export default useFormattedBalance;
