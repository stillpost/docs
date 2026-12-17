**What this draft is for.** Traffic analysis: size classes, time classes, and the padding
rules that make length and timing independent of content within a profile.

**Main ideas.** Every envelope is padded to a bucket (256 B to 1 MiB) before sealing, so
the home learns a class, not a length. A time class delays a deposit to the end of its
window. Padding is the client's job and costs the home nothing. The independence of size
and time classes from content is a property test (META-3), not an assumption.
