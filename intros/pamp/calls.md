**What this draft is for.** Calls: signalling inside the encrypted session, and the media
protection end to end (native frames or the SFrame interop profile), for 1:1 and room calls.

**Main ideas.** A call has a base key from the session (or the room's exporter) and rotates
`call-key(n)` from it. Media is sealed per frame with a sender key, so a TURN relay carries
ciphertext only. Signalling is ordinary content (type 15), so it inherits the session's
protection. Field 4 names the media scheme in an offer, field 5 the chain counter of the
1:1 key.
