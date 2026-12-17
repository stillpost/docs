**What this draft is for.** The performance budget: what operations cost, what a profile
must permit (such as N-way parallel chunk work), and which optimisations are targets rather
than commitments.

**Main ideas.** Sizes are priced in advance (a room member fetches its own envelope per
epoch; a rekey is a large padded message). Erasure coding for lossy bearers is a target
(PERF-4), not yet an artifact - check the status before claiming a gain.
