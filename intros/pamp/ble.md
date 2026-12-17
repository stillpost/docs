**What this draft is for.** The Bluetooth LE bearer: two devices in the same room, no network
and no home. It fixes the 182-byte frame, discovery by rotating hint, the GATT service,
delay-tolerant delivery with acknowledgements, reduced shaping, and the capabilities of the
link.

**Main ideas.** An envelope is cut into 182-byte chunks with no header; the receiver appends
until the bytes are one CBOR item. Each account holds a random BLE secret, given to contacts
and rotated every 15 minutes into an 8-byte hint, so a scanner without the secret sees
unrelated values. A queued envelope waits 7 days for its peer, is acknowledged in 33 bytes
(no signature), and typing indicators go out at most every 30 seconds.
