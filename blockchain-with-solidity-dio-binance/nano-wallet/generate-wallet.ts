import nanocurrency from "nanocurrency-web";

const { wallet: nanoWallet } = nanocurrency;

export interface GenerateWalletResult {
  mnemonic: string;
  seed: string;
  address: string;
  publicKey: string;
  privateKey: string;
}

/**
 * Generate a new Nano (XNO) wallet.
 *
 * Nano is its own layer-1 network: it has no token contract address and no gas.
 * Amounts on the wire are raw, where 1 XNO = 10^30 raw, so keep them as strings.
 * @returns Object containing mnemonic, seed, and the first account
 */
export function generateWallet(): GenerateWalletResult {
  const generated = nanoWallet.generate();
  const account = generated.accounts[0];
  return {
    mnemonic: generated.mnemonic,
    seed: generated.seed,
    address: account.address,
    publicKey: account.publicKey,
    privateKey: account.privateKey,
  };
}
