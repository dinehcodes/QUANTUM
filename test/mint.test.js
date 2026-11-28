import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Keypair } from '@solana/web3.js';
import { launchCoin } from '../src/mint.js';
import { loadBits } from '../src/core.js';

const bits = loadBits('examples/demo/bits.txt');
const coin = { name: 'QPC Demo', symbol: 'DEMO', decimals: 6, supply: 1_000_000_000, expectedFingerprint: 'bbe1d931e4f93f5e4567f82ad1bfcae9d58215d8e0af8b6367f719b2047d4ea7' };

test('dry-run launch builds signed transactions at the quantum address', async () => {
  const s = await launchCoin({ bits, coin, wallet: Keypair.generate(), dryRun: true });
  assert.equal(s.address, 'HmLRDu1BwcyYBLjoLNNc6uKi6kwDLewT1ovRvkzTc5oS');
  assert.equal(s.mintAuthority, 'revoked');
  assert.equal(s.freezeAuthority, 'none');
  assert.equal(s.signatures.length, 2);
});

test('launch refuses bits that do not match the commitment', async () => {
  await assert.rejects(
    launchCoin({ bits: (bits[0] === '1' ? '0' : '1') + bits.slice(1), coin, wallet: Keypair.generate(), dryRun: true }),
    /do not match the committed fingerprint/,
  );
});

test('classic SPL mode also works', async () => {
  const s = await launchCoin({ bits, coin: { ...coin, program: 'spl' }, wallet: Keypair.generate(), dryRun: true });
  assert.equal(s.tokenStandard, 'SPL Token (classic)');
});
