**What this draft is for.** Direct delivery: the bearer between two peers with no home in
the path, for when a session already exists and the network allows a connection.

**Main ideas.** Read it with `https` and `onion`: it shares the envelope, and differs only
in how the bytes reach the peer. No home means no signed ack - the peer's own answer is the
only confirmation.
