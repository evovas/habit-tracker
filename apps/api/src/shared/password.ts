import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

interface ScryptParams {
  N: number;
  r: number;
  p: number;
}

const ALGORITHM = 'scrypt';
const SALT_LENGTH = 16;
const KEY_LENGTH = 64;
const PARAMS: ScryptParams = { N: 2 ** 17, r: 8, p: 1 };
const MAX_MEMORY = 256 * 1024 * 1024;

const deriveKey = (
  password: string,
  salt: Buffer,
  keyLength: number,
  params: ScryptParams,
): Promise<Buffer> => new Promise((resolve, reject) => {
  scrypt(
    password,
    salt,
    keyLength,
    { ...params, maxmem: MAX_MEMORY },
    (err, derivedKey) => {
      if (err) {
        reject(err);
      } else {
        resolve(derivedKey);
      }
    });
});

export const hashPassword = async (password: string): Promise<string> => {
  const salt = randomBytes(SALT_LENGTH);
  const key = await deriveKey(password, salt, KEY_LENGTH, PARAMS);
  return [
    ALGORITHM,
    PARAMS.N,
    PARAMS.r,
    PARAMS.p,
    salt.toString('hex'),
    key.toString('hex'),
  ].join('$');
};

export const verifyPassword
  = async (password: string, stored: string): Promise<boolean> => {
    const [algorithm, n, r, p, saltHex, keyHex] = stored.split('$');
    if (algorithm !== ALGORITHM || !n || !r || !p || !saltHex || !keyHex) {
      throw new Error('Unsupported password hash format');
    }

    const expected = Buffer.from(keyHex, 'hex');
    const actual = await deriveKey(
      password,
      Buffer.from(saltHex, 'hex'),
      expected.length,
      { N: Number(n), r: Number(r), p: Number(p) },
    );
    return timingSafeEqual(actual, expected);
  };
