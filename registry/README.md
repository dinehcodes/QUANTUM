# 📜 QPC Registry

Every coin here is re-verified by CI on each push: `SHA-256(bits) == fingerprint` and `derive(bits) == address`.

Project mint (CA) · [`8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV`](https://solscan.io/token/8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV)

A verified registry entry requires the mint’s raw measurement bits and published commitment.

## Add your coin

1. Launch with `qpc launch` and reveal your bits.
2. Create `registry/<SYMBOL>/` with:
   - `bits.txt` — the revealed bits
   - `coin.json` — `name`, `symbol`, `address`, `fingerprint`, `provider`, `backend`, `ibmJobId`, `qubits`, `shots`, `launchedAt`, links
3. Run `node scripts/verify-registry.js` locally, then open a PR.

Listing here means **only** that the quantum derivation checks out. It is not an endorsement of any token.
