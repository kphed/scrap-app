import { memo } from 'react';
import { BigNumber } from 'bignumber.js';
import { useBalance, useContractRead } from 'wagmi';
import { lyra, wsLyra, wsLyraPool } from '../contracts/lyraFinance';
import LiquidityCard from '../components/liquidity-card';
import cryptoPoolAbi from '../contracts/abi/crypto-pool.json';

const LyraFinanceStakingLiquidityContainer = () => {
  const { data: tokenOneBalance } = useBalance({
    address: wsLyraPool.address,
    token: lyra.address,
  });
  const { data: tokenTwoBalance } = useBalance({
    address: wsLyraPool.address,
    token: wsLyra.address,
  });
  const { data: tokenExchangeRate } = useContractRead({
    address: wsLyraPool.address,
    abi: cryptoPoolAbi,
    functionName: 'get_dy',
    args: [0, 1, '1000000000000000000'],
    watch: true,
    cacheTime: 10_000,
  });

  const formattedPoolTokens =
    tokenOneBalance && tokenTwoBalance
      ? `${new BigNumber(tokenOneBalance.value.toString())
          .dividedBy(1e18)
          .toFormat(0)} LYRA / ${new BigNumber(tokenTwoBalance.value.toString())
          .dividedBy(1e18)
          .toFormat(0)} wsLYRA`
      : 'Loading...';
  const formattedTokenExchangeRate = tokenExchangeRate
    ? `1 LYRA = ${new BigNumber(tokenExchangeRate.toString())
        .dividedBy(1e18)
        .toFormat(6)} wsLYRA`
    : 'Loading...';

  return (
    <LiquidityCard
      poolTokens={formattedPoolTokens}
      tokenExchangeRate={formattedTokenExchangeRate}
    />
  );
};

export default memo(LyraFinanceStakingLiquidityContainer);
