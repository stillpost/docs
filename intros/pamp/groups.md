**What this draft is for.** The group machinery under `rooms`: the epoch tree (an MLS-like
tree of nodes and leaves), commits, welcomes, add and remove, and the key derivation that
gives each epoch its secrets.

**Main ideas.** Each member is a leaf, each epoch is a generation of the tree, and a commit
changes it for everyone. Wraps deliver new secrets to changed paths; a welcome brings a new
member in. The exporter of an epoch keys the room's mailboxes and the commit log.
