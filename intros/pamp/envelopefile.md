**What this draft is for.** The envelope file: a `.pamp` file carrying one or more sealed
envelopes, for hand-off across a table, a USB stick, or any channel that carries files.

**Main ideas.** The container is deterministic CBOR: a version, entries (token, size class,
time class, sealed body, nonce) and an optional hybrid signature by the writing device that
proves who wrote the file - which the sealed envelopes cannot. A reader takes the entries
that are its own and skips the rest, and never deletes the file: deletion is the user's
decision. Shaping is at the full level; there is no push or resume.
