import { test } from 'node:test';
import assert from 'node:assert/strict';
import { base58, deriveKeypair, fingerprint, loadBits, normalizeBits, verify } from '../src/core.js';
import { analyze } from '../src/stats.js';
import { buildCertificate } from '../src/certificate.js';

const DEMO = {
  bits: loadBits('examples/demo/bits.txt'),
  fingerprint: 'bbe1d931e4f93f5e4567f82ad1bfcae9d58215d8e0af8b6367f719b2047d4ea7',
  address: 'HmLRDu1BwcyYBLjoLNNc6uKi6kwDLewT1ovRvkzTc5oS',
};

test('demo fixture contains 8,192 bits', () => {
  assert.equal(DEMO.bits.length, 8192);
});

test('demo fingerprint matches the reference vector', () => {
  assert.equal(fingerprint(DEMO.bits), DEMO.fingerprint);
});

test('demo bits derive the expected address', () => {
  assert.equal(deriveKeypair(DEMO.bits).address, DEMO.address);
});

test('verify() passes for the demo data and fails for one flipped bit', () => {
  assert.equal(verify({ bits: DEMO.bits, expectedFingerprint: DEMO.fingerprint, expectedAddress: DEMO.address }).ok, true);
  const flipped = (DEMO.bits[0] === '0' ? '1' : '0') + DEMO.bits.slice(1);
  const r = verify({ bits: flipped, expectedFingerprint: DEMO.fingerprint, expectedAddress: DEMO.address });
  assert.equal(r.ok, false);
  assert.ok(r.checks.every((c) => !c.ok));
});

test('derived keypair matches @solana/web3.js', async () => {
  const { Keypair } = await import('@solana/web3.js');
  const kp = deriveKeypair(DEMO.bits);
  assert.equal(Keypair.fromSeed(kp.seed).publicKey.toBase58(), kp.address);
  assert.equal(Keypair.fromSecretKey(Uint8Array.from(kp.secretKey)).publicKey.toBase58(), kp.address);
});

test('normalizeBits accepts whitespace and JSON shot arrays', () => {
  assert.equal(normalizeBits('01 10\n11'), '011011');
  assert.equal(normalizeBits(JSON.stringify({ shots: ['01', '10'] })), '0110');
  assert.throws(() => normalizeBits('0102'));
});

test('base58 keeps leading zero bytes', () => {
  assert.equal(base58(Buffer.from([0, 0, 1])), '112');
});

test('reference bits pass randomness health checks', () => {
  const r = analyze(DEMO.bits);
  assert.equal(r.pass, true, JSON.stringify(r.tests));
});

test('certificate carries address and fingerprint', () => {
  const c = buildCertificate({ bits: DEMO.bits, meta: { symbol: 'DEMO' } });
  assert.equal(c.address, DEMO.address);
  assert.equal(c.fingerprint, DEMO.fingerprint);
  assert.equal(c.quantum.shots, 128);
});
