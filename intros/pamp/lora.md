**What this draft is for.** The LoRa bearer: raw LoRa between two radios, no LoRaWAN server,
for links agreed out of band.

**Main ideas.** A frame size of 51 to 222 bytes, fragments `{1: set id, 2: seq, 3: total, 4:
bytes}`, reassembly that keeps the first copy of each fragment, a retry window, and the
region's duty cycle tracked by the client itself. There is **no first contact** (a KEM
ciphertext and a round trip do not fit a duty-cycled link): the session must exist over a
richer bearer first. Shaping is minimal, and typing and read state are never sent.
