**What this draft is for.** The cryptographic heart: identity and keys, pairing, the hybrid
KEM, the key schedule, the ratchet and healing, per-message authentication, and backup and
migration. Every bearer and every client implements it; read it before any of them.

**Main ideas.**
- An account is a root key; a device has a hybrid signing key (Ed448 + ML-DSA-87) and a
  hybrid KEM key (X448 + ML-KEM-1024), and the account id is 48 bytes derived from the root.
- The key schedule is HKDF-SHA-512 over the intro KEM secret and an optional pairing PSK.
- The ratchet derives message and MAC keys per message and heals on a rekey.
- The recovery phrase is the root in words; a client explains it, shows it once, and never
  stores it.
