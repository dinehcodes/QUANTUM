<div align="center">

<img src="assets/banner.svg" alt="Quantum Protected Coin" width="100%"/>

<br/>

[![Solana](https://img.shields.io/badge/Solana-Blockchain-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)
[![IBM Quantum](https://img.shields.io/badge/IBM_Quantum-Qubit_Measurements-052FAD?style=for-the-badge&logo=ibm&logoColor=white)](https://quantum.cloud.ibm.com)
[![Qiskit](https://img.shields.io/badge/Qiskit-1.x-6929C4?style=for-the-badge&logo=qiskit&logoColor=white)](https://qiskit.org)
[![Node](https://img.shields.io/badge/Node.js-%E2%89%A518-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
<br/>
[![Standard](https://img.shields.io/badge/standard-QPC--1-7cf7ff?style=flat-square)](docs/PROTOCOL.md)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

### Quantum Protected Coin

Quantum Protected Coin is a Solana toolkit for deriving mint addresses from real IBM Quantum measurements. Commit the hash, mint, then reveal the bits for one-command verification. Explore Solana’s post-quantum migration roadmap and Helius’s research on quantum-resistant signatures and vaults.

[**Quick start**](#-quick-start) · [**How it works**](#-how-it-works) · [**Quantum readiness**](#quantum-readiness) · [**Launch your own**](#-launch-your-own-quantum-protected-coin) · [**Docs**](docs/) · [**FAQ**](#-faq)

**Solana mint address (CA)**

[`8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV`](https://solscan.io/token/8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV)

</div>

---

## Quantum readiness

<table>
<tr>
<td width="50%" valign="top">

<a href="https://solana.com/branding"><img src="assets/solana-logomark.svg" alt="Official Solana logo" height="28"/></a>

### Solana’s migration path

The Solana Foundation describes how the network could move to post-quantum signatures. Anza and Firedancer have each built an initial implementation of Falcon, a signature scheme with compact signatures. The roadmap covers choosing a scheme for new wallets and migrating existing wallets. [Solana Foundation’s readiness update](https://solana.com/news/quantum-readiness)

</td>
<td width="50%" valign="top">

<a href="https://www.helius.dev/brand"><img src="assets/helius-logo.svg" alt="Official Helius logo" height="28"/></a>

### Helius’s protocol research

Helius examines what a migration would require for wallet addresses, transaction signatures, and validator keys. Its analysis covers the larger payloads of post-quantum signatures and hash-based Winternitz vaults, which apply their own signing rules to assets moved into the vault. [Helius’s post-quantum analysis](https://www.helius.dev/blog/solana-post-quantum-cryptography)

</td>
</tr>
</table>

**What QPC-1 verifies.** Given the published measurement bits and pre-launch SHA-256 commitment, anyone can check that those bits match the commitment and derive the stated mint address. Standard Ed25519 wallets retain the security properties of Ed25519. The Solana and Helius resources describe ecosystem research, and post-quantum custody requires a wallet or vault configured for that purpose.

---

## 📑 Contents

- [Quantum readiness](#quantum-readiness)
- [What is a Quantum Protected Coin?](#-what-is-a-quantum-protected-coin)
- [How it works](#-how-it-works)
- [Quick start](#-quick-start)
- [Launch your own Quantum Protected Coin](#-launch-your-own-quantum-protected-coin)
- [CLI reference](#-cli-reference)
- [Coin configuration](#%EF%B8%8F-coin-configuration)
- [What “protected” means](#%EF%B8%8F-what-protected-means)
- [Randomness checks](#-randomness-checks)
- [QPC vs. every other “quantum” token](#-qpc-vs-every-other-quantum-token)
- [Repository layout](#-repository-layout)
- [Roadmap](#%EF%B8%8F-roadmap)
- [FAQ](#-faq)

---

## ⚛️ What is a Quantum Protected Coin?

The **Quantum Protected Coin (QPC)** protocol derives a Solana mint address from raw qubit measurements. A public commitment made before minting lets anyone verify the derivation once the measurements are revealed.

<table>
<tr>
<td width="33%" valign="top">

### 🎲 Born from qubits
64 qubits are put into superposition and measured 128 times. The 8,192 outcomes are true quantum randomness — nobody, including the dev, can predict or choose them.

</td>
<td width="33%" valign="top">

### 🔒 Committed first
The SHA-256 fingerprint of those bits is posted **before** the token exists. The bits can’t be swapped afterwards without breaking the hash.

</td>
<td width="33%" valign="top">

### ✅ Verifiable forever
After launch the raw bits are revealed. Anyone runs one command and gets **exactly** the contract address. Qubits in, address out.

</td>
</tr>
</table>

This repository packages that process so **anyone can mint their own Quantum Protected Coin** on Solana — and so every holder can verify one in seconds.

---

## 🔬 How it works

<div align="center">
<img src="assets/flow.svg" alt="QPC pipeline" width="100%"/>
</div>

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Coin creator
    participant IBM as IBM Quantum
    participant X as Public (X / GitHub)
    participant SOL as Solana
    participant Holder as Anyone

    Dev->>IBM: Run circuit: H on 64 qubits + measure, 128 shots
    IBM-->>Dev: 8,192 raw bits + job id
    Dev->>X: Post SHA-256(bits)  — the commitment
    Note over Dev: bits stay secret
    Dev->>SOL: Create mint at ed25519(SHA-256("quantum-mint-seed-v1:"+bits))
    Dev->>SOL: Mint fixed supply, revoke mint & freeze authority
    Dev->>X: Reveal raw bits + IBM job id
    Holder->>Holder: SHA-256(bits) == commitment ?
    Holder->>Holder: derived address == contract address ?
    Holder-->>X: ✅ Verified quantum-born
```

### The math in four lines

| Step | Formula | Output |
|:-:|---|---|
| 1 | `bits = measure(H⊗64 \|0⟩) × 128` | 8,192-character string of `0`/`1` |
| 2 | `fingerprint = SHA-256(bits)` | 64-hex commitment, posted **before** launch |
| 3 | `seed = SHA-256("quantum-mint-seed-v1:" ‖ bits)` | 32-byte ed25519 seed |
| 4 | `address = base58(ed25519_pubkey(seed))` | the token’s contract address |

Full specification: [`docs/PROTOCOL.md`](docs/PROTOCOL.md).

---

## 🚀 Quick start

```bash
git clone https://github.com/dinehcodes/QUANTUM.git
cd QUANTUM
npm install
```

To verify this mint’s QPC-1 provenance, use its raw measurement bits and the SHA-256 fingerprint published before minting. In the example below, replace `PRE_LAUNCH_SHA256` with that fingerprint and use `bits.txt` for the published measurements.

```bash
node bin/qpc.js verify -b bits.txt -f PRE_LAUNCH_SHA256 \
  -a 8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV
```

The [Solscan mint page](https://solscan.io/token/8zvdzrofmz9kXUMnfw69wU4yT9MVgapcyUJeFAHxWRsV) shows the on-chain account. The QPC-1 proof requires the two inputs above.

---

## 🪙 Launch your own Quantum Protected Coin

> [!IMPORTANT]
> The order matters. **Commit → Launch → Reveal.** If you reveal the bits before your mint exists, anyone can create an account at your address first.

| # | Step | Command | Time |
|:-:|---|---|:-:|
| 1 | Get an IBM Quantum API key (free Open Plan works) | [quantum.cloud.ibm.com](https://quantum.cloud.ibm.com) | 2 min |
| 2 | Harvest 8,192 quantum bits | `python quantum/generate_bits.py` | 1–30 min (queue) |
| 3 | Check the randomness | `node bin/qpc.js analyze -b quantum/out/bits.txt` | 1 s |
| 4 | **Publish the commitment** (fingerprint only) | `node bin/qpc.js commit -b quantum/out/bits.txt --job <id> --backend <name>` | 1 s |
| 5 | Fill in your coin config | `cp config/coin.example.json my-coin.json` | 2 min |
| 6 | Rehearse on devnet | `node bin/qpc.js launch -c my-coin.json -n devnet` | 30 s |
| 7 | **Launch on mainnet** | `node bin/qpc.js launch -c my-coin.json -n mainnet-beta` | 30 s |
| 8 | **Reveal** bits + certificate | `node bin/qpc.js certificate -b quantum/out/bits.txt -c my-coin.json` | 1 s |
| 9 | Let the world verify | `node bin/qpc.js verify -b bits.txt -f <fp> -a <CA>` | 1 s |

> [!TIP]
> Testing devnet with the same bits you’ll use on mainnet is fine — devnet and mainnet are separate ledgers. Just never post the bits publicly before step 7.

Step-by-step guide with screenshots-in-words: [`docs/LAUNCH-GUIDE.md`](docs/LAUNCH-GUIDE.md).

### Using a launchpad instead?

`qpc export-keypair` writes the quantum mint keypair in Solana CLI format, so you can use it with any tool that accepts a custom mint keypair:

```bash
node bin/qpc.js export-keypair -b quantum/out/bits.txt -o quantum-mint.json
spl-token create-token quantum-mint.json          # classic SPL via Solana CLI
```

---

## 🧰 CLI reference

| Command | What it does | Key options |
|---|---|---|
| `qpc derive` | Bits → fingerprint + coin address | `-b <bits>` |
| `qpc commit` | Creates the pre-launch commitment & a ready-to-post text | `-b`, `--job`, `--backend`, `-o` |
| `qpc analyze` | NIST-style randomness checks + per-qubit bias bar | `-b`, `-q <qubits>` |
| `qpc launch` | Creates the token **at the quantum address** on Solana | `-c <config>`, `-n <network>`, `-k <wallet>`, `--dry-run` |
| `qpc certificate` | Writes a Quantum Birth Certificate (`.json` + `.md`) | `-b`, `-c`, `-o` |
| `qpc verify` | Checks bits against fingerprint and/or address | `-b`, `-f`, `-a`, `--json` |
| `qpc export-keypair` | Exports the mint keypair for other tools | `-b`, `-o` |

Use it as a library too:

```js
import { deriveKeypair, fingerprint, verify } from 'quantum-protected-coin';

const { address } = deriveKeypair(bits);
verify({ bits, expectedFingerprint, expectedAddress }).ok; // true
```

---

## ⚙️ Coin configuration

[`config/coin.example.json`](config/coin.example.json)

| Field | Type | Default | Description |
|---|---|---|---|
| `name` | string | — | Token name shown in wallets |
| `symbol` | string | — | Ticker, e.g. `QUANTUM` |
| `uri` | string | `""` | Off-chain metadata JSON (logo, description, socials) |
| `decimals` | number | `6` | Token decimals |
| `supply` | number | `1000000000` | Whole tokens minted once to your wallet |
| `bits` | path | — | Your quantum bit file |
| `expectedFingerprint` | hex | — | Launch is **refused** if bits don’t match it |
| `ibmJobId` / `backend` | string | — | Written into on-chain metadata & certificate |
| `program` | `token-2022` \| `spl` | `token-2022` | Token-2022 stores name, symbol and the quantum fingerprint **on-chain** |
| `revokeMint` | bool | `true` | Fixed supply forever |
| `revokeFreeze` | bool | `true` | No one can freeze holders |
| `revokeUpdate` | bool | `false` | Lock metadata permanently |

### On-chain metadata written by `qpc launch`

| Key | Example |
|---|---|
| `name` / `symbol` | `Quantum` / `QUANTUM` |
| `quantum_fingerprint` | Pre-launch SHA-256 fingerprint |
| `quantum_seed_tag` | `quantum-mint-seed-v1` |
| `ibm_job` | IBM Quantum job ID |
| `quantum_backend` | IBM Quantum backend name |

---

## 🛡️ What “protected” means

These checks describe the QPC-1 procedure and its default launch configuration.

| Threat | Protected? | How |
|---|:-:|---|
| Dev changes the address after publishing the commitment | ✅ | The committed bit string fixes the derived mint address |
| Dev swaps the data after launch | ✅ | SHA-256 commitment posted before the mint existed |
| Fake “quantum” claim with no evidence | ✅ | Raw bits + IBM job id + one-command verification |
| Infinite mint / rug by printing | ✅ | Mint authority revoked by default |
| Wallets frozen by the dev | ✅ | No freeze authority by default |
| Revealed bits let someone control the token | ✅ | The quantum keypair is **never** an authority — it only names the address |
| Future attacks against Ed25519 wallet signatures | ⚠️ | Wallet security depends on the signing scheme. See [Quantum readiness](#quantum-readiness) and [`docs/SECURITY.md`](docs/SECURITY.md). |

QPC-1 verifies the link between the committed bits and the mint address. Supply and freeze controls are independently visible on the mint account.

---

## 📊 Randomness checks

Run `node bin/qpc.js analyze -b bits.txt` on a measurement file to inspect bit frequency, runs, byte entropy, and per-qubit bias. These checks describe the measurements. The published commitment and the derived mint address are the inputs for verifying provenance.

More in [`docs/RANDOMNESS.md`](docs/RANDOMNESS.md).

---

## 🥊 QPC vs. every other “quantum” token

| | Typical “quantum” token | Vanity-address token | **Quantum Protected Coin** |
|---|:-:|:-:|:-:|
| Real quantum computer involved | ❌ | ❌ | ✅ |
| Address derivation | Project-specific | Grinds for a chosen prefix | Deterministic from the committed bits |
| Pre-launch commitment | ❌ | ❌ | ✅ SHA-256 |
| Public raw data | ❌ | ❌ | ✅ 8,192 bits |
| IBM job reference published | ❌ | ❌ | ✅ |
| One-command verification | ❌ | ❌ | ✅ `qpc verify` |
| Commitment can be stored on-chain | Varies | Varies | ✅ Token-2022 metadata |
| Supply locked by default | varies | varies | ✅ |

---

## 🗂 Repository layout

```text
QUANTUM/
├── bin/qpc.js                 # command-line tool
├── src/
│   ├── core.js                # bits → fingerprint → seed → address (QPC-1)
│   ├── stats.js               # randomness health checks
│   ├── mint.js                # Solana launch (Token-2022 / SPL)
│   └── certificate.js         # Quantum Birth Certificate
├── quantum/
│   ├── generate_bits.py       # harvest bits on IBM Quantum (Qiskit)
│   ├── verify.py              # independent Python verifier
│   └── requirements.txt
├── config/coin.example.json   # template for your coin
├── registry/                  # registry submission format
├── scripts/                   # render-art.js (bits → SVG art), verify-registry.js
├── examples/demo/             # synthetic reference vector and dry-run config
├── assets/                    # banner, official logos and verification diagram
├── docs/                      # protocol, launch guide, security, randomness, FAQ
```

---

## 🗺️ Roadmap

- [x] CLI: derive · commit · analyze · launch · certificate · verify
- [x] IBM Quantum bit harvester (Qiskit Runtime, SamplerV2)
- [x] Token-2022 launch with on-chain quantum metadata & revoked authorities
- [x] Independent Python verifier
- [ ] Web verifier page — drop in bits, get ✅/❌ in the browser
- [x] [Registry submission format](registry/) and automated derivation checks
- [ ] Fetch & verify bits directly from IBM job results by job id
- [ ] Support for more quantum providers (IonQ, Quantinuum, AWS Braket)
- [ ] Optional post-quantum (Winternitz) vault for treasury funds

---

## ❓ FAQ

<details>
<summary><b>Is the coin actually “made” in a quantum computer?</b></summary>

In the QPC-1 procedure, a quantum computer produces the measurement bits. The mint address is derived from those bits, and the mint transaction uses Solana.
</details>

<details>
<summary><b>Couldn’t the dev just run IBM many times and pick the best result?</b></summary>

The creator can run more than one job before publishing a commitment. After publication, the hash fixes which bit string the creator must reveal to pass verification.
</details>

<details>
<summary><b>The bits are public, so the mint private key is public. Is that dangerous?</b></summary>

No. The mint account already exists, so the key can’t create it again, and `qpc launch` never makes the quantum key an authority. Mint and freeze authority belong to your wallet and are revoked. The key controls nothing. Details in <a href="docs/SECURITY.md">SECURITY.md</a>.
</details>

<details>
<summary><b>Do I need to pay for IBM Quantum?</b></summary>

No — IBM’s Open Plan includes free monthly time on real 100+ qubit processors, far more than a 64-qubit × 128-shot job needs.
</details>

<details>
<summary><b>How much SOL does a launch cost?</b></summary>

About 0.007 SOL: ≈0.0049 SOL rent for the mint with on-chain metadata, ≈0.002 SOL for your token account, plus network fees. Liquidity is separate and up to you.
</details>

<details>
<summary><b>Can I verify a QPC without installing anything?</b></summary>

Any SHA-256 tool plus any ed25519 library will do — the scheme is four lines. See <a href="docs/PROTOCOL.md">PROTOCOL.md</a> for a reference implementation in plain Python.
</details>

More in [`docs/FAQ.md`](docs/FAQ.md).

---

## 🤝 Contributing

PRs welcome — especially new quantum providers, the web verifier and registry entries. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) first.

## ⚠️ Disclaimer

This is open-source software for creating and verifying tokens. It is **not** financial advice and makes no claim about the value of any token. Memecoins are highly speculative; never invest more than you can afford to lose. Always do your own research.

<div align="center">

---

**Qubits in. Address out.**

<sub>Made with ⚛️ for the Solana community · MIT License</sub>

</div>
