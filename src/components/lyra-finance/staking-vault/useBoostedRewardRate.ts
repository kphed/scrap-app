import { useState, useEffect } from 'react';
import { getBoostedRewardRate } from '../../../contracts/lyraFinance';

const useBoostedRewardRate = () => {
  const [boostedRewardRate, setBoostedRewardRate] = useState('0');

  useEffect(() => {
    if (boostedRewardRate === '0') {
      (async () => {
        setBoostedRewardRate(await getBoostedRewardRate());
      })();
    }
  }, [boostedRewardRate, setBoostedRewardRate]);

  return boostedRewardRate;
};

export default useBoostedRewardRate;
