# TaoScope Local

**2026 Bittensor Global Hackathon — Track 2: Tools & Infrastructure**
(testing frameworks · monitoring & analytics · performance evaluation)

Simulate a subnet's incentive mechanism locally before deploying to testnet:
miner quality/latency, validator weight matrices, trust drift, emission shares,
emission concentration (Gini), and anomaly detection for the two attacks subnet
owners fear most — **weight-copying validators** (cosine similarity > 0.995)
and **Sybil clusters**.

## Run
- Browser: open `index.html` (no build, no API key)
- Tests: `node test.js` → 7/7 pass

## Why
Subnet incentive design is 30% of judging and the hardest part to get right.
Today builders tune weights blind and discover copycats after emissions leak.
TaoScope gives a 20-round local rehearsal with attack injection in one click.

## Roadmap
1. Import live metagraph weights (testnet) instead of demo data
2. Validator/miner fingerprint clustering for Sybil detection
3. Export weight recommendations as a subnet config diff

## Pitch (go-to-market)
Free local tool → hosted monitoring for subnet owners (alerts on copycat/Sybil,
weekly emission-concentration report). Buyers: subnet teams who lose emissions
to gaming. Built during the hackathon window; no pre-existing code.
