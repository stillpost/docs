**What this draft is for.** Onion routing: sending an envelope through one or more hops that
each see only their neighbour.

**Main ideas.** Each layer is sealed to one hop's KEM key and peeled in turn; a hop answers
before peeling, so it learns nothing from the answer, and it rate-limits by source address
because it must decapsulate before it can check anything. There is no signed ack across
onion hops: the sender learns nothing back, by design.
