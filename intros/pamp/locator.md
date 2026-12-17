**What this draft is for.** How a contact is found and proved: the contact token, the
locator record and its fields, the key-transparency log, discovery, and the update rules
(staged changes, the veto window, gossip, split views). Clients depend on it for their
security, so implementers should read it with `relay`.

**Main ideas.**
- A contact code is a token derived from the account id and a salt; it reveals nothing.
- The record is signed and carries homes, devices, the intro key, the roster and a KT proof.
- A client pins the home's key, remembers the log head it saw, and refuses a rolled-back
  or forked view.
- A device-signed change of homes or intro key is staged for 24 hours and can be vetoed.
