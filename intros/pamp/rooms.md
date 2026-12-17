**What this draft is for.** Group messaging: the room's epoch tree, per-member mailboxes, the commit log and its consistency rules, the welcome, and the distribution service with its candidate list and takeover.

**Main ideas.** Each epoch has per-member mailboxes and a commit log derived from the epoch
exporter. The lowest-sequence commit that authenticates wins. A DS that equivocates
produces two commits a member can hold, which is evidence to refuse it and take over.
Membership is hidden from the DS: tokens change every epoch and name no account.
