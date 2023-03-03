import contracts from '../';
import erc20Abi from '../abi/erc20.json';
import vaultAbi from '../abi/vault.json';
import { toWei } from '../bn.js';

contracts.INIT_LYRA_FINANCE();

const { LYRA_TOKEN, STK_LYRA_TOKEN, VAULT } = contracts.LYRA_FINANCE;

export const depositTokens = ['stkLYRA', 'LYRA'];

export const useDepositBalanceParams = (tokenIndex, address) => ({
  address,
  token: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  watch: true,
});

export const useRedeemBalanceParams = (address) => ({
  address,
  token: VAULT.ADDRESS,
  watch: true,
});

export const useContractReadAllowanceParams = (tokenIndex, owner) => ({
  address: tokenIndex === 0 ? STK_LYRA_TOKEN.ADDRESS : LYRA_TOKEN.ADDRESS,
  abi: erc20Abi,
  functionName: 'allowance',
  args: [owner, VAULT.ADDRESS],
});

export const usePrepareContractWriteDepositParams = (
  tokenIndex,
  assets,
  user
) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: tokenIndex === 0 ? 'deposit' : 'depositLYRA',
  args: [toWei(assets), user],
});

export const usePrepareContractWriteRedeemParams = (shares, user) => ({
  address: VAULT.ADDRESS,
  abi: vaultAbi,
  functionName: 'redeem',
  args: [toWei(shares), user, user],
});

export const callStaticDeposit = async (tokenIndex, assets, user) => {
  const callStatic =
    tokenIndex === 0
      ? VAULT.CONTRACT.callStatic.deposit
      : VAULT.CONTRACT.callStatic.depositLYRA;
  const shares = await callStatic(toWei(assets), user, {
    from: user,
  });

  return shares.toString();
};

export const callStaticRedeem = async (shares, user) => {
  const assets = await VAULT.CONTRACT.callStatic.redeem(
    toWei(shares),
    user,
    user,
    {
      from: user,
    }
  );

  return assets.toString();
};
