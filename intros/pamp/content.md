**What this draft is for.** What a message is: the content item around the sealed payload,
the content-type registry, and one section per type (text, attachment, reaction, reply,
edit, withdraw, poll, vote, sticker, view-once, receipt, typing, read state, call control,
channel post, log head, epoch key, abuse report, and the rest).

**Main ideas.** The content type lives inside the seal, so a home cannot tell what a
message is. A type a client does not know is dropped and logged, never a crash. Attachments
carry a manifest in the message and their sealed chunks out of band. Abuse reports are
deniable: the sender's own log is what can confirm them.
