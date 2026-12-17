**What this draft is for.** One account on several devices: the roster, leases, the two
flavours of revocation, the sync blob, and what pairing carries between devices.

**Main ideas.** Devices have 30-day leases by default (1 to 365), renewed by another device,
never themselves. Revocation is *retired* (removed forward) or *compromised* (plus a wipe
request and a rekey of every contact). The sync blob is a signed, versioned snapshot of
conversations, read marks and settings under a rotating key, so a rollback is detectable.

**If you have one device only**, read it anyway: leases and revocation are what make a
stolen device stop mattering.
