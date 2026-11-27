#!/usr/bin/env python3
"""
Independent Python verifier for Quantum Protected Coins (no Node.js needed).

    pip install pynacl base58
    python quantum/verify.py examples/demo/bits.txt \
        --fingerprint bbe1d931e4f93f5e4567f82ad1bfcae9d58215d8e0af8b6367f719b2047d4ea7 \
        --address HmLRDu1BwcyYBLjoLNNc6uKi6kwDLewT1ovRvkzTc5oS
"""
import argparse
import hashlib
import re
import sys

import base58
from nacl.signing import SigningKey

SEED_TAG = "quantum-mint-seed-v1:"


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("bits_file")
    p.add_argument("--fingerprint")
    p.add_argument("--address")
    a = p.parse_args()

    bits = re.sub(r"[\s,]", "", open(a.bits_file).read())
    if not re.fullmatch(r"[01]+", bits):
        sys.exit("bit file must contain only 0 and 1")

    fp = hashlib.sha256(bits.encode()).hexdigest()
    seed = hashlib.sha256((SEED_TAG + bits).encode()).digest()
    address = base58.b58encode(bytes(SigningKey(seed).verify_key)).decode()

    print(f"bits         {len(bits)}")
    print(f"fingerprint  {fp}")
    print(f"address      {address}")
    ok = True
    if a.fingerprint:
        good = fp == a.fingerprint.lower()
        ok &= good
        print(("✔" if good else "✖") + " fingerprint matches commitment")
    if a.address:
        good = address == a.address
        ok &= good
        print(("✔" if good else "✖") + " address matches contract")
    print("VERIFIED" if ok else "NOT VERIFIED")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
