import CryptoES from "crypto-es";

const ENCRYPTION_SECRET =
  "fba6de95eb5c824ec3d0ff6888c553dcdcdc8068d472a437515d966566df74c7";
const SALT = "salt"; // Same as backend
const ITERATIONS = 1000;
const IV_LENGTH = 16; // bytes
const SALT_HEX_LENGTH = 32; // hex chars
const KEY_SIZE = 256;
const deriveKey = (secret, salt) => {
  return CryptoES.PBKDF2(secret, CryptoES.enc.Utf8.parse(salt), {
    keySize: KEY_SIZE / SALT_HEX_LENGTH,
    iterations: ITERATIONS,
  });
};

export function encryptData(data) {
  const stringData = typeof data === "string" ? data : JSON.stringify(data);
  const iv = CryptoES.lib.WordArray.random(IV_LENGTH);
  const key = deriveKey(ENCRYPTION_SECRET, SALT);

  const encrypted = CryptoES.AES.encrypt(stringData, key, {
    iv,
    mode: CryptoES.mode.CTR,
    padding: CryptoES.pad.NoPadding,
  });

  return (
    iv.toString(CryptoES.enc.Hex) +
    encrypted.ciphertext.toString(CryptoES.enc.Base64)
  );
}

export function decryptData(encryptedString) {
  const ivHex = encryptedString.slice(0, SALT_HEX_LENGTH);
  const encryptedBase64 = encryptedString.slice(SALT_HEX_LENGTH);

  const iv = CryptoES.enc.Hex.parse(ivHex);
  const key = deriveKey(ENCRYPTION_SECRET, SALT);

  const decrypted = CryptoES.AES.decrypt(
    { ciphertext: CryptoES.enc.Base64.parse(encryptedBase64) },
    key,
    {
      iv,
      mode: CryptoES.mode.CTR,
      padding: CryptoES.pad.NoPadding,
    }
  );

  return decrypted.toString(CryptoES.enc.Utf8);
}
