import { assert } from "@std/assert";
import { generateWallet, isValidAddress, isValidMnemonic } from "./mod.ts";

Deno.test("generateWallet returns a wallet object with expected properties", () => {
  const wallet = generateWallet();
  assert(
    typeof wallet.address === "string" && wallet.address.startsWith("nano_") &&
      wallet.address.length === 65,
    "Address should be a 65-character nano_ address",
  );
  assert(
    typeof wallet.mnemonic === "string" &&
      wallet.mnemonic.split(" ").length >= 12,
    "Mnemonic should be a valid string",
  );
  assert(
    typeof wallet.seed === "string" && wallet.seed.length > 0,
    "Seed should be a non-empty string",
  );
  assert(
    typeof wallet.publicKey === "string" && wallet.publicKey.length > 0,
    "Public key should be a non-empty string",
  );
  assert(
    typeof wallet.privateKey === "string" && wallet.privateKey.length > 0,
    "Private key should be a non-empty string",
  );
});

Deno.test("generateWallet produces a valid mnemonic", () => {
  const wallet = generateWallet();
  assert(isValidMnemonic(wallet.mnemonic), "Mnemonic should be valid");
});

Deno.test("isValidAddress accepts nano_ and xrb_ genesis address and rejects a changed checksum", () => {
  const genesis =
    "nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3";
  assert(isValidAddress(genesis), "Genesis nano_ address should be valid");
  assert(
    isValidAddress(genesis.replace("nano_", "xrb_")),
    "Legacy xrb_ address should be valid",
  );
  assert(
    !isValidAddress(genesis.slice(0, -1) + "4"),
    "Address with a changed checksum should be rejected",
  );
});
