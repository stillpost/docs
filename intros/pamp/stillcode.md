**What this draft is for.** The visual code: how bytes become the round identity symbol, the
layouts and versions, the kinds, and how it is rendered and decoded.

**Main ideas.** Reed-Solomon parity lets a reader correct errors; v1 carries less than v2 (our
64-byte contact code needs v2). A host of up to 16 bytes and a payload of 65 to 80 bytes fit
a Stillcode; anything longer is a QR code. Codes are for humans comparing identity, and a
reader that sees an unknown kind ignores it.
