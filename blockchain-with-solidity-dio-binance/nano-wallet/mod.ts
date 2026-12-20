import nanocurrency from "nanocurrency-web";
import { generateWallet } from "./generate-wallet.ts";

const { tools } = nanocurrency;

/**
 * Example usage:
 *
 * import { generateWallet } from "./mod.ts";
 *
 * const wallet = generateWallet();
 * console.log("Address:", wallet.address);
 * // Do NOT log mnemonic/privateKey in production!
 */

const wallet = generateWallet();

console.info(`Generated Wallet! 🚀
  ---
  Address: ${wallet.address}
  Private Key: ${wallet.privateKey}
  Seed: ${wallet.seed}
  Mnemonic: ${wallet.mnemonic}
  ---
`);

/**
 * Validate a mnemonic phrase.
 * @param mnemonic - The mnemonic to validate
 * @returns True if valid, false otherwise
 */
export function isValidMnemonic(mnemonic: string): boolean {
  return tools.validateMnemonic(mnemonic);
}

/**
 * Validate a Nano address (nano_ or legacy xrb_ prefix, with checksum).
 * @param address - The address to validate
 * @returns True if valid, false otherwise
 */
export function isValidAddress(address: string): boolean {
  return tools.validateAddress(address);
}

export * from "./generate-wallet.ts";
