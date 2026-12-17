**What this draft is for.** The HTTPS bearer: the base URL and ALPN, the operation set and
error model, TLS rules, rate limits, push wake-ups, and how a home answers a client.

**Main ideas.** TLS 1.3 only, no 0-RTT (a replayed deposit would store twice). Bodies are
CBOR, errors are a three-field map, and a 429 carries Retry-After. Push wake-ups never
carry envelope data. Standard ALPN only on censored paths, so no protocol name exists for
a censor to block.
