**What this draft is for.** The home's contract: what a relay must do, for anyone running
or writing one. It fixes the operations, the mailbox model, capabilities, signed
acknowledgements, the locator log, canaries and seizure disclosures, retention, limits,
push, and onion forwarding.

**Main ideas.** A home stores sealed envelopes and sees only tokens, size and time classes,
and ciphertext. Capabilities are bearer tokens it stores only as hashes. Every deposit is
answered with a signed ack. The locator log is append-only and Merkle-proved, and a canary
is the operator's statement that nothing has been compelled - which is why only a person
signs it.
